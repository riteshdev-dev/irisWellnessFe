import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell.tsx";
import { ProfileCompletionGuard } from "./components/ProfileCompletionGuard.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import { ToastContainer } from "./components/Toast.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import { AdminDashboardPage } from "./pages/AdminDashboardPage.tsx";
import { CertificatesAdminPage, EnrollmentsAdminPage, ReportsPage, UserDetailPage, UsersAdminPage } from "./pages/AdminRecordsPage.tsx";
import { CertificatesPage, VerifyCertificatePage } from "./pages/CertificatesPage.tsx";
import { CourseEditorPage, CurriculumPage } from "./pages/CourseEditorPage.tsx";
import { CoursePlayerPage } from "./pages/CoursePlayerPage.tsx";
import { CoursesPage } from "./pages/CoursesPage.tsx";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage.tsx";
import { LearningPage } from "./pages/LearningPage.tsx";
import { LoginPage } from "./pages/LoginPage.tsx";
import { ProfilePage } from "./pages/ProfilePage.tsx";
import { SignupPage } from "./pages/SignupPage.tsx";
import { UserDashboardPage } from "./pages/UserDashboardPage.tsx";
import { VerifyOtpPage } from "./pages/VerifyOtpPage.tsx";
import { WebsiteDashboardPage } from "./pages/website/WebsiteDashboardPage.tsx";
import { AboutPageManagement, HomePageManagement, LegalPageManagement, WebsiteSettingsPage } from "./pages/website/WebsitePages.tsx";
import {
  BlogCategoryManagement,
  BlogManagement,
  CampManagement,
  FaqManagement,
  GalleryManagement,
  ProgramManagement,
  ServiceManagement,
  TestimonialManagement,
  WorkshopManagement,
} from "./pages/website/WebsiteEntities.tsx";
import { ContactEnquiriesPage, EventRegistrationsPage } from "./pages/website/WebsiteInbox.tsx";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/verify" element={<VerifyOtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/certificates/verify/:code" element={<VerifyCertificatePage />} />
          <Route element={<ProtectedRoute role="USER"><AppShell /></ProtectedRoute>}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route element={<ProfileCompletionGuard />}>
              <Route path="/dashboard" element={<UserDashboardPage />} />
              <Route path="/learning" element={<LearningPage />} />
              <Route path="/learning/:courseId" element={<CoursePlayerPage />} />
              <Route path="/assessments" element={<Navigate to="/learning" replace />} />
              <Route path="/assessments/:assessmentId" element={<Navigate to="/learning" replace />} />
              <Route path="/exam/:attemptId" element={<Navigate to="/learning" replace />} />
              <Route path="/certificates" element={<CertificatesPage />} />
            </Route>
          </Route>
          <Route element={<ProtectedRoute role="ADMIN"><AppShell /></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/courses" element={<CoursesPage />} />
            <Route path="/admin/courses/:courseId" element={<CourseEditorPage />} />
            <Route path="/admin/curriculum" element={<CurriculumPage />} />
            <Route path="/admin/assessments" element={<Navigate to="/admin" replace />} />
            <Route path="/admin/assessments/:assessmentId" element={<Navigate to="/admin" replace />} />
            <Route path="/admin/users" element={<UsersAdminPage />} />
            <Route path="/admin/users/:userId" element={<UserDetailPage />} />
            <Route path="/admin/enrollments" element={<EnrollmentsAdminPage />} />
            <Route path="/admin/certificates" element={<CertificatesAdminPage />} />
            <Route path="/admin/reports" element={<ReportsPage />} />
            <Route path="/admin/website" element={<WebsiteDashboardPage />} />
            <Route path="/admin/website/home" element={<HomePageManagement />} />
            <Route path="/admin/website/about" element={<AboutPageManagement />} />
            <Route path="/admin/website/services" element={<ServiceManagement />} />
            <Route path="/admin/website/programs" element={<ProgramManagement />} />
            <Route path="/admin/website/camps" element={<CampManagement />} />
            <Route path="/admin/website/workshops" element={<WorkshopManagement />} />
            <Route path="/admin/website/blogs" element={<BlogManagement />} />
            <Route path="/admin/website/blog-categories" element={<BlogCategoryManagement />} />
            <Route path="/admin/website/gallery" element={<GalleryManagement />} />
            <Route path="/admin/website/testimonials" element={<TestimonialManagement />} />
            <Route path="/admin/website/faqs" element={<FaqManagement />} />
            <Route path="/admin/website/enquiries" element={<ContactEnquiriesPage />} />
            <Route path="/admin/website/registrations" element={<EventRegistrationsPage />} />
            <Route path="/admin/website/legal" element={<LegalPageManagement />} />
            <Route path="/admin/website/settings" element={<WebsiteSettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
