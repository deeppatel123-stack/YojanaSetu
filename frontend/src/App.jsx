import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProfileProvider } from "@/contexts/ProfileContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { SchemeProvider } from "@/contexts/SchemeContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardProfile from "./pages/DashboardProfile";
import DashboardSchemes from "./pages/DashboardSchemes";
import DashboardActionPlan from "./pages/DashboardActionPlan";
import DashboardReminders from "./pages/DashboardReminders";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminSchemes from "./pages/admin/AdminSchemes";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminRegister from "./pages/admin/AdminRegister";
import NotFound from "./pages/NotFound";
import { Layout } from "@/components/layout/Layout";

const queryClient = new QueryClient();

function LoadingScreen() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFBFC]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F6B73]"></div>
        </div>
    );
}

// Protected Route wrapper for Citizen Users (Student & Farmer)
function ProtectedRoute({ children }) {
    const { isAuthenticated, isLoading, user } = useAuth();
    if (isLoading) {
        return <LoadingScreen />;
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    if (user?.role === 'admin') {
        return <Navigate to="/admin" replace />;
    }
    return <>{children}</>;
}

// Admin Route wrapper for Officers
function AdminRoute({ children }) {
    const { isAuthenticated, isLoading, user } = useAuth();
    if (isLoading) {
        return <LoadingScreen />;
    }
    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }
    if (user?.role !== 'admin') {
        return <Navigate to="/dashboard" replace />;
    }
    return <>{children}</>;
}

// Public Route wrapper (redirects logged-in users to dashboard)
function PublicRoute({ children }) {
    const { isAuthenticated, isLoading, user } = useAuth();
    if (isLoading) {
        return <LoadingScreen />;
    }
    if (isAuthenticated) {
        return <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />;
    }
    return <>{children}</>;
}

function AppRoutes() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout><Landing /></Layout>} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/admin/login" element={<PublicRoute><AdminLogin /></PublicRoute>} />
            <Route path="/admin/register" element={<PublicRoute><AdminRegister /></PublicRoute>} />
            
            {/* Protected Dashboard Routes for Citizens */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard/profile" element={<ProtectedRoute><DashboardProfile /></ProtectedRoute>} />
            <Route path="/dashboard/schemes" element={<ProtectedRoute><DashboardSchemes /></ProtectedRoute>} />
            <Route path="/dashboard/action-plan" element={<ProtectedRoute><DashboardActionPlan /></ProtectedRoute>} />
            <Route path="/dashboard/reminders" element={<ProtectedRoute><DashboardReminders /></ProtectedRoute>} />
            
            {/* Protected Admin Routes for Officers */}
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
            <Route path="/admin/schemes" element={<AdminRoute><AdminSchemes /></AdminRoute>} />
            <Route path="/admin/settings" element={<AdminRoute><AdminSettings /></AdminRoute>} />
            
            {/* Redirect Aliases for legacy routes */}
            <Route path="/profile" element={<Navigate to="/dashboard/profile" replace />} />
            <Route path="/schemes" element={<Navigate to="/dashboard/schemes" replace />} />
            <Route path="/action-plan" element={<Navigate to="/dashboard/action-plan" replace />} />
            <Route path="/reminders" element={<Navigate to="/dashboard/reminders" replace />} />
            
            {/* 404 Fallback */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

const App = () => (
    <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <LanguageProvider>
                    <AccessibilityProvider>
                        <AuthProvider>
                            <SchemeProvider>
                                <ProfileProvider>
                                    <Toaster />
                                    <Sonner />
                                    <BrowserRouter>
                                        <AppRoutes />
                                    </BrowserRouter>
                                </ProfileProvider>
                            </SchemeProvider>
                        </AuthProvider>
                    </AccessibilityProvider>
                </LanguageProvider>
            </TooltipProvider>
        </QueryClientProvider>
    </ErrorBoundary>
);

export default App;