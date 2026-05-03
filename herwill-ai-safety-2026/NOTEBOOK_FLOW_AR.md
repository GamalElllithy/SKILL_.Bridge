# شكل الـ Notebook المقترح

## Cell 1 - Install

```python
!pip install -q transformers datasets accelerate thop
```

## Cell 2 - Imports + Config

انسخي من `train_submit.py`:

- كل سطور الـ imports
- `CFG`
- `seed_everything`

## Cell 3 - Helper Functions

انسخي:

- `find_file`
- `clean_text`
- `prepare_dataframe`
- `tokenize_batch`
- `compute_metrics`
- `WeightedTrainer`
- `HFClassifierWrapper`

## Cell 4 - Training Utilities

انسخي:

- `build_datasets`
- `build_model`
- `save_training_curve`
- `save_confusion_matrix`
- `measure_nop`
- `train_with_validation`
- `train_final_model`

## Cell 5 - Run Pipeline

انسخي:

- `main()`
- ثم شغلي:

```python
main()
```

## Cell 6 - Show Results

```python
import pandas as pd
from IPython.display import Image, display

display(Image(filename="artifacts/training_curve.png"))
display(Image(filename="artifacts/confusion_matrix.png"))
pd.read_csv("artifacts/submission.csv").head()
```

## أفضل ترتيب للشرح داخل الـ notebook

ضعي عنوان Markdown قبل كل جزء مثل:

- `## 1. Install Libraries`
- `## 2. Import Packages and Define Config`
- `## 3. Data Loading and Cleaning`
- `## 4. Model Training`
- `## 5. Validation Results`
- `## 6. NOP Calculation`
- `## 7. Submission File`

## مهم جدًا

- لا تكتبي كل الكود في خلية واحدة ضخمة
- ولا تقسميه على 20 خلية بدون عناوين
- 5 إلى 7 خلايا مرتبة هو الشكل الأفضل
