import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard, Users, FileText, LogOut, Menu, X, Globe, ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

export function AdminLayout({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();
    const { language, setLanguage, t } = useLanguage();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { path: '/admin', label: t('admin.overview'), icon: LayoutDashboard },
        { path: '/admin/users', label: t('admin.users'), icon: Users },
        { path: '/admin/schemes', label: t('admin.schemes'), icon: FileText },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-[#FAFBFC] font-sans">
            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-50 w-full bg-[#083337] text-white border-b border-teal-900 shadow-md">
                <div className="flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            {sidebarOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                        </Button>
                        <Link to="/admin" className="flex items-center gap-2">
                            <Logo className="h-8 w-8 rounded-lg"/>
                            <span className="font-display font-extrabold text-white">YojanaSetu Admin</span>
                        </Link>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-[#F5A623]"/>
                </div>
            </header>

            {/* Sidebar */}
            <aside className={cn("fixed inset-y-0 left-0 z-40 w-64 bg-[#083337] text-white border-r border-teal-900 transform transition-transform duration-200 overflow-hidden", sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
                <div className="flex flex-col h-full min-h-0 overflow-hidden">
                    {/* Sidebar Header */}
                    <div className="hidden lg:flex items-center gap-3 px-5 py-4 border-b border-teal-900 shrink-0">
                        <Link to="/admin" className="flex items-center gap-3">
                            <Logo className="h-9 w-9 rounded-xl"/>
                            <div>
                                <h1 className="font-display text-lg font-black text-white leading-tight">
                                    Yojana<span className="text-[#F5A623]">Setu</span>
                                </h1>
                                <p className="text-[11px] text-teal-200 font-semibold">
                                    Official Admin Portal
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* Officer Info */}
                    <div className="px-4 py-3.5 border-b border-teal-900 shrink-0">
                        <div className="flex items-center gap-3 p-3 bg-white/10 rounded-2xl border border-white/10">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5A623] text-slate-950">
                                <ShieldCheck className="h-5 w-5"/>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] text-teal-200 font-bold uppercase tracking-wider">{t('admin.roleLabel')}</p>
                                <p className="text-xs font-bold text-white truncate capitalize">{t('admin.role')}</p>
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
                                        ? "bg-[#F5A623] text-slate-950 shadow-md"
                                        : "text-teal-100 hover:bg-white/10 hover:text-white")}
                                >
                                    <Icon className="h-4 w-4"/>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="px-4 py-4 border-t border-teal-900 space-y-3 shrink-0">
                        <Link to="/dashboard">
                            <Button variant="outline" size="sm" className="w-full gap-2 text-xs font-bold text-teal-100 border-teal-800 bg-white/5 hover:bg-white/10 hover:text-white rounded-xl h-9">
                                <ArrowLeft className="h-4 w-4"/>
                                {t('admin.backToSite')}
                            </Button>
                        </Link>

                        {/* Language Toggle */}
                        <div className="flex items-center justify-between pt-1">
                            <span className="text-xs text-teal-200 font-semibold flex items-center gap-2">
                                <Globe className="h-4 w-4"/>
                                Language
                            </span>
                            <div className="flex items-center bg-white/10 border border-white/15 rounded-xl p-1">
                                <button onClick={() => setLanguage('en')} className={cn("px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors", language === 'en'
                                    ? "bg-[#F5A623] text-slate-950"
                                    : "text-teal-100 hover:text-white")}>
                                    EN
                                </button>
                                <button onClick={() => setLanguage('hi')} className={cn("px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors", language === 'hi'
                                    ? "bg-[#F5A623] text-slate-950"
                                    : "text-teal-100 hover:text-white")}>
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
            {sidebarOpen && (<div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}/>)}

            {/* Main Content */}
            <main className="min-h-screen lg:pl-64">
                {children}
            </main>
        </div>
    );
}