import os
import re
import random
import warnings
from dataclasses import dataclass
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from datasets import Dataset
from sklearn.metrics import classification_report, confusion_matrix, f1_score
from sklearn.model_selection import train_test_split
from sklearn.utils.class_weight import compute_class_weight
from thop import profile
from transformers import (
    AutoModelForSequenceClassification,
    AutoTokenizer,
    DataCollatorWithPadding,
    EarlyStoppingCallback,
    Trainer,
    TrainingArguments,
    set_seed,
)

warnings.filterwarnings("ignore")
os.environ["TOKENIZERS_PARALLELISM"] = "false"


@dataclass
class CFG:
    model_name: str = "microsoft/Multilingual-MiniLM-L12-H384"
    num_labels: int = 3
    max_length: int = 160
    valid_size: float = 0.1
    seed: int = 42
    learning_rate: float = 2e-5
    weight_decay: float = 0.01
    train_batch_size: int = 32
    eval_batch_size: int = 64
    epochs: int = 3
    warmup_ratio: float = 0.1
    final_train_epochs: int = 2
    output_dir: str = "artifacts"


def seed_everything(seed: int) -> None:
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    torch.cuda.manual_seed_all(seed)
    set_seed(seed)


def find_file(filename: str) -> Path:
    search_roots = [
        Path.cwd(),
        Path("/kaggle/input"),
        Path("/kaggle/working"),
    ]

    for root in search_roots:
        if root.exists():
            matches = list(root.rglob(filename))
            if matches:
                return matches[0]
    raise FileNotFoundError(f"Could not find {filename}.")


def clean_text(text: str) -> str:
    text = str(text)
    text = re.sub(r"http\S+|www\.\S+", " [URL] ", text)
    text = re.sub(r"@\w+", " [USER] ", text)
    text = re.sub(r"#(\w+)", r" \1 ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def prepare_dataframe(df: pd.DataFrame, is_train: bool = True) -> pd.DataFrame:
    df = df.copy()
    df["text"] = df["text"].fillna("").apply(clean_text)
    if is_train:
        df = df.rename(columns={"y": "label"})
        df["label"] = df["label"].astype(int)
    return df


def tokenize_batch(batch, tokenizer):
    return tokenizer(
        batch["text"],
        truncation=True,
        max_length=CFG.max_length,
    )


def compute_metrics(eval_pred):
    logits, labels = eval_pred
    preds = np.argmax(logits, axis=1)
    macro_f1 = f1_score(labels, preds, average="macro")
    return {"macro_f1": macro_f1}


class WeightedTrainer(Trainer):
    def __init__(self, *args, class_weights=None, **kwargs):
        super().__init__(*args, **kwargs)
        self.class_weights = class_weights

    def compute_loss(self, model, inputs, return_outputs=False, num_items_in_batch=None):
        labels = inputs.pop("labels")
        outputs = model(**inputs)
        logits = outputs.logits
        loss_fct = nn.CrossEntropyLoss(weight=self.class_weights.to(logits.device))
        loss = loss_fct(logits, labels)
        return (loss, outputs) if return_outputs else loss


class HFClassifierWrapper(nn.Module):
    def __init__(self, model):
        super().__init__()
        self.model = model

    def forward(self, input_ids, attention_mask):
        return self.model(input_ids=input_ids, attention_mask=attention_mask).logits


def build_datasets(train_df, valid_df, test_df, tokenizer):
    train_ds = Dataset.from_pandas(train_df[["text", "label"]], preserve_index=False)
    valid_ds = Dataset.from_pandas(valid_df[["text", "label"]], preserve_index=False)
    test_ds = Dataset.from_pandas(test_df[["text"]], preserve_index=False)

    train_ds = train_ds.map(lambda x: tokenize_batch(x, tokenizer), batched=True)
    valid_ds = valid_ds.map(lambda x: tokenize_batch(x, tokenizer), batched=True)
    test_ds = test_ds.map(lambda x: tokenize_batch(x, tokenizer), batched=True)

    train_ds = train_ds.remove_columns(["text"])
    valid_ds = valid_ds.remove_columns(["text"])
    test_ds = test_ds.remove_columns(["text"])

    train_ds.set_format(type="torch")
    valid_ds.set_format(type="torch")
    test_ds.set_format(type="torch")
    return train_ds, valid_ds, test_ds


def build_model():
    return AutoModelForSequenceClassification.from_pretrained(
        CFG.model_name,
        num_labels=CFG.num_labels,
    )


def save_training_curve(trainer: Trainer, output_dir: Path) -> None:
    history = trainer.state.log_history
    train_loss_points = [(item["epoch"], item["loss"]) for item in history if "loss" in item and "epoch" in item]
    eval_f1_points = [(item["epoch"], item["eval_macro_f1"]) for item in history if "eval_macro_f1" in item and "epoch" in item]

    if not train_loss_points and not eval_f1_points:
        return

    plt.figure(figsize=(10, 5))

    if train_loss_points:
        epochs, losses = zip(*train_loss_points)
        plt.plot(epochs, losses, marker="o", label="train_loss")

    if eval_f1_points:
        epochs, f1s = zip(*eval_f1_points)
        plt.plot(epochs, f1s, marker="o", label="eval_macro_f1")

    plt.title("Training History")
    plt.xlabel("Epoch")
    plt.grid(True, alpha=0.3)
    plt.legend()
    plt.tight_layout()
    plt.savefig(output_dir / "training_curve.png", dpi=160)
    plt.close()


def save_confusion_matrix(y_true, y_pred, output_dir: Path) -> None:
    cm = confusion_matrix(y_true, y_pred)
    plt.figure(figsize=(6, 5))
    plt.imshow(cm, interpolation="nearest", cmap="Blues")
    plt.title("Confusion Matrix")
    plt.colorbar()
    tick_marks = np.arange(3)
    plt.xticks(tick_marks, ["0", "1", "2"])
    plt.yticks(tick_marks, ["0", "1", "2"])
    plt.xlabel("Predicted")
    plt.ylabel("True")

    for i in range(cm.shape[0]):
        for j in range(cm.shape[1]):
            plt.text(j, i, str(cm[i, j]), ha="center", va="center")

    plt.tight_layout()
    plt.savefig(output_dir / "confusion_matrix.png", dpi=160)
    plt.close()


def measure_nop(model, tokenizer) -> int:
    wrapped_model = HFClassifierWrapper(model.cpu().eval())
    sample = tokenizer(
        "This is a safety test. বাংলা text mixed with English.",
        padding="max_length",
        truncation=True,
        max_length=CFG.max_length,
        return_tensors="pt",
    )
    _, params = profile(
        wrapped_model,
        inputs=(sample["input_ids"], sample["attention_mask"]),
        verbose=False,
    )
    return int(params)


def train_with_validation(train_ds, valid_ds, tokenizer, class_weights, output_dir: Path):
    model = build_model()
    data_collator = DataCollatorWithPadding(tokenizer=tokenizer)

    args = TrainingArguments(
        output_dir=str(output_dir / "checkpoints"),
        learning_rate=CFG.learning_rate,
        per_device_train_batch_size=CFG.train_batch_size,
        per_device_eval_batch_size=CFG.eval_batch_size,
        num_train_epochs=CFG.epochs,
        weight_decay=CFG.weight_decay,
        warmup_ratio=CFG.warmup_ratio,
        evaluation_strategy="epoch",
        save_strategy="epoch",
        logging_strategy="epoch",
        load_best_model_at_end=True,
        metric_for_best_model="macro_f1",
        greater_is_better=True,
        report_to="none",
        seed=CFG.seed,
        fp16=torch.cuda.is_available(),
    )

    trainer = WeightedTrainer(
        model=model,
        args=args,
        train_dataset=train_ds,
        eval_dataset=valid_ds,
        tokenizer=tokenizer,
        data_collator=data_collator,
        compute_metrics=compute_metrics,
        class_weights=class_weights,
        callbacks=[EarlyStoppingCallback(early_stopping_patience=1)],
    )

    trainer.train()
    return trainer


def train_final_model(full_train_df, tokenizer, class_weights, output_dir: Path):
    full_ds = Dataset.from_pandas(full_train_df[["text", "label"]], preserve_index=False)
    full_ds = full_ds.map(lambda x: tokenize_batch(x, tokenizer), batched=True)
    full_ds = full_ds.remove_columns(["text"])
    full_ds.set_format(type="torch")

    model = build_model()
    data_collator = DataCollatorWithPadding(tokenizer=tokenizer)

    args = TrainingArguments(
        output_dir=str(output_dir / "final_model"),
        learning_rate=CFG.learning_rate,
        per_device_train_batch_size=CFG.train_batch_size,
        num_train_epochs=CFG.final_train_epochs,
        weight_decay=CFG.weight_decay,
        warmup_ratio=CFG.warmup_ratio,
        evaluation_strategy="no",
        save_strategy="no",
        logging_strategy="epoch",
        report_to="none",
        seed=CFG.seed,
        fp16=torch.cuda.is_available(),
    )

    trainer = WeightedTrainer(
        model=model,
        args=args,
        train_dataset=full_ds,
        tokenizer=tokenizer,
        data_collator=data_collator,
        class_weights=class_weights,
    )

    trainer.train()
    trainer.save_model(str(output_dir / "final_model"))
    tokenizer.save_pretrained(str(output_dir / "final_model"))
    return trainer


def main():
    seed_everything(CFG.seed)
    output_dir = Path(CFG.output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    train_path = find_file("train.csv")
    test_path = find_file("test.csv")

    train_df = pd.read_csv(train_path)
    test_df = pd.read_csv(test_path)

    train_df = prepare_dataframe(train_df, is_train=True)
    test_df = prepare_dataframe(test_df, is_train=False)

    train_split, valid_split = train_test_split(
        train_df,
        test_size=CFG.valid_size,
        random_state=CFG.seed,
        stratify=train_df["label"],
    )

    tokenizer = AutoTokenizer.from_pretrained(CFG.model_name)
    train_ds, valid_ds, test_ds = build_datasets(train_split, valid_split, test_df, tokenizer)

    class_weights = compute_class_weight(
        class_weight="balanced",
        classes=np.array(sorted(train_df["label"].unique())),
        y=train_split["label"].values,
    )
    class_weights = torch.tensor(class_weights, dtype=torch.float)

    trainer = train_with_validation(train_ds, valid_ds, tokenizer, class_weights, output_dir)

    valid_preds_output = trainer.predict(valid_ds)
    valid_preds = np.argmax(valid_preds_output.predictions, axis=1)
    valid_labels = valid_split["label"].to_numpy()
    valid_macro_f1 = f1_score(valid_labels, valid_preds, average="macro")

    report_text = classification_report(valid_labels, valid_preds, digits=4)
    with open(output_dir / "validation_report.txt", "w", encoding="utf-8") as f:
        f.write(f"Validation Macro F1: {valid_macro_f1:.6f}\n\n")
        f.write(report_text)

    save_training_curve(trainer, output_dir)
    save_confusion_matrix(valid_labels, valid_preds, output_dir)

    final_trainer = train_final_model(train_df, tokenizer, class_weights, output_dir)
    nop = measure_nop(final_trainer.model, tokenizer)

    test_preds_output = final_trainer.predict(test_ds)
    test_preds = np.argmax(test_preds_output.predictions, axis=1)

    submission = pd.DataFrame(
        {
            "id": pd.read_csv(test_path)["id"],
            "y_pred": test_preds.astype(int),
            "parameters": nop,
        }
    )
    submission.to_csv(output_dir / "submission.csv", index=False)

    print("=" * 80)
    print(f"Validation Macro F1: {valid_macro_f1:.6f}")
    print(f"NOP (parameters): {nop}")
    print(f"Submission saved to: {output_dir / 'submission.csv'}")
    print("=" * 80)


if __name__ == "__main__":
    main()
