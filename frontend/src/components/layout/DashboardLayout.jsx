import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, FileText, ClipboardList, Bell, LogOut, Menu, X, GraduationCap, Wheat, Globe, Shield, ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

export function DashboardLayout({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { language, setLanguage, t } = useLanguage();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { path: '/dashboard', label: 'Overview', icon: LayoutDashboard },
        { path: '/dashboard/profile', label: t('nav.profile'), icon: User },
        { path: '/dashboard/schemes', label: t('nav.schemes'), icon: FileText },
        { path: '/dashboard/action-plan', label: t('nav.actionPlan'), icon: ClipboardList },
        { path: '/dashboard/reminders', label: t('nav.reminders'), icon: Bell },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isStudent = user?.role === 'student';
    const RoleIcon = isStudent ? GraduationCap : Wheat;

    return (
        <div className="min-h-screen bg-[#FAFBFC] font-sans text-foreground">
            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-50 w-full bg-white border-b border-border shadow-2xs">
                <div className="flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            {sidebarOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                        </Button>
                        <Link to="/dashboard" className="flex items-center gap-2">
                            <Logo className="h-8 w-8 rounded-lg"/>
                            <span className="font-display font-black text-foreground text-lg">Yojana<span className="text-[#0F6B73]">Setu</span></span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${isStudent ? 'bg-teal-50 text-[#0F6B73] border-teal-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                            <RoleIcon className="h-3.5 w-3.5" />
                            <span className="capitalize">{user?.role || 'Citizen'}</span>
                        </span>
                    </div>
                </div>
            </header>

            {/* Sidebar */}
            <aside className={cn("fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-border/80 transform transition-transform duration-200 overflow-hidden shadow-xs", sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
                <div className="flex flex-col h-full min-h-0 overflow-hidden">
                    
                    {/* Sidebar Logo Header */}
                    <div className="hidden lg:flex items-center gap-3 px-5 py-4 border-b border-border/70 shrink-0">
                        <Link to="/dashboard" className="flex items-center gap-3">
                            <Logo className="h-9 w-9 rounded-xl shrink-0"/>
                            <div>
                                <h1 className="font-display text-xl font-black text-foreground leading-tight">
                                    Yojana<span className="text-[#0F6B73]">Setu</span>
                                </h1>
                                <p className="text-[11px] text-muted-foreground font-semibold">
                                    Students & Farmers Portal
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* User Card */}
                    <div className="px-4 py-3.5 border-b border-border/70 shrink-0">
                        <div className="flex items-center gap-3 p-3 bg-[#FAFBFC] rounded-2xl border border-border/80 shadow-2xs">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold text-sm shrink-0 ${isStudent ? 'bg-[#0F6B73] text-white' : 'bg-[#F5A623] text-slate-950'}`}>
                                <RoleIcon className="h-5 w-5"/>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-display font-bold text-xs text-foreground truncate">{user?.name || 'User'}</p>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className={`inline-block w-2 h-2 rounded-full ${isStudent ? 'bg-[#0F6B73]' : 'bg-[#F5A623]'}`} />
                                    <span className="text-[11px] text-muted-foreground font-semibold capitalize">{user?.role || 'Citizen'} Account</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-4 space-y-1.5">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link 
                                    key={item.path} 
                                    to={item.path} 
                                    onClick={() => setSidebarOpen(false)} 
                                    className={cn("flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all", isActive
                                        ? "bg-[#0F6B73] text-white shadow-sm"
                                        : "text-muted-foreground hover:bg-[#FAFBFC] hover:text-foreground")}
                                >
                                    <Icon className="h-4 w-4"/>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="px-4 py-4 border-t border-border/70 space-y-3 shrink-0">
                        <Link to="/">
                            <Button variant="outline" size="sm" className="w-full gap-2 text-xs font-bold border-border bg-white text-muted-foreground hover:text-foreground rounded-xl h-9">
                                <ArrowLeft className="h-4 w-4"/>
                                Back to Main Website
                            </Button>
                        </Link>

                        {/* Language Switch */}
                        <div className="flex items-center justify-between pt-1">
                            <span className="text-xs text-muted-foreground font-semibold flex items-center gap-2">
                                <Globe className="h-4 w-4 text-[#0F6B73]"/>
                                Language
                            </span>
                            <div className="flex items-center bg-[#FAFBFC] border border-border rounded-xl p-1">
                                <button onClick={() => setLanguage('en')} className={cn("px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors", language === 'en'
                                    ? "bg-[#0F6B73] text-white"
                                    : "text-muted-foreground hover:text-foreground")}>
                                    EN
                                </button>
                                <button onClick={() => setLanguage('hi')} className={cn("px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors", language === 'hi'
                                    ? "bg-[#0F6B73] text-white"
                                    : "text-muted-foreground hover:text-foreground")}>
                                    हिं
                                </button>
                            </div>
                        </div>

                        {/* Logout */}
                        <Button variant="destructive" size="sm" className="w-full gap-2 rounded-xl text-xs font-bold h-9" onClick={handleLogout}>
                            <LogOut className="h-4 w-4"/>
                            {t('auth.logout')}
                        </Button>
                    </div>

                </div>
            </aside>

            {/* Overlay for mobile */}
            {sidebarOpen && (<div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}/>)}

            {/* Main Content */}
            <main className="min-h-screen lg:pl-64">
                {children}
            </main>
        </div>
    );
}
