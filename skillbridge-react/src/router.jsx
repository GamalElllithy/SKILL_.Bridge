import { createBrowserRouter } from "react-router-dom";
import { MarketingLayout } from "./layouts/MarketingLayout";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { LandingPage } from "./pages/LandingPage";
import { StudentDashboardPage } from "./pages/StudentDashboardPage";
import { CompanyDashboardPage } from "./pages/CompanyDashboardPage";
import { MatchingPage } from "./pages/MatchingPage";
import { StudentProfilePage } from "./pages/StudentProfilePage";
import { CompanyProfilePage } from "./pages/CompanyProfilePage";
import { NotFoundPage } from "./pages/NotFoundPage";

const studentNav = [
  { label: "Overview", to: "/app/student" },
  { label: "Matching", to: "/matching" },
  { label: "Student Profile", to: "/profiles/student" },
  { label: "Company View", to: "/app/company" }
];

const companyNav = [
  { label: "Overview", to: "/app/company" },
  { label: "Talent Matching", to: "/matching?mode=company" },
  { label: "Company Profile", to: "/profiles/company" },
  { label: "Student View", to: "/app/student" }
];

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MarketingLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "matching", element: <MatchingPage /> },
      { path: "profiles/student", element: <StudentProfilePage /> },
      { path: "profiles/company", element: <CompanyProfilePage /> }
    ]
  },
  {
    path: "/app/student",
    element: (
      <DashboardLayout
        audience="Student cockpit"
        heading="Progress, opportunity, and readiness in one flow"
        navItems={studentNav}
        cta={{ label: "Open matching", to: "/matching" }}
      />
    ),
    children: [{ index: true, element: <StudentDashboardPage /> }]
  },
  {
    path: "/app/company",
    element: (
      <DashboardLayout
        audience="Company studio"
        heading="A hiring view built around skill signals instead of noise"
        navItems={companyNav}
        cta={{ label: "Review talent", to: "/matching?mode=company" }}
      />
    ),
    children: [{ index: true, element: <CompanyDashboardPage /> }]
  },
  { path: "*", element: <NotFoundPage /> }
]);
