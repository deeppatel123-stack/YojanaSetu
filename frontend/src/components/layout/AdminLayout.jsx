import { Link, useLocation, useNavigate } from 'react';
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
        <div className="min-h-screen bg-[#FAFBFC] font-sans text-foreground">
            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-50 w-full bg-white border-b border-border shadow-2xs">
                <div className="flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            {sidebarOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                        </Button>
                        <Link to="/admin" className="flex items-center gap-2">
                            <Logo className="h-8 w-8 rounded-lg"/>
                            <span className="font-display font-black text-foreground text-lg">Yojana<span className="text-[#0F6B73]">Setu</span> Admin</span>
                        </Link>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#083337] text-white">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#F5A623]" />
                        <span>Officer</span>
                    </span>
                </div>
            </header>

            {/* Sidebar */}
            <aside className={cn("fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-border/80 transform transition-transform duration-200 overflow-hidden shadow-xs", sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
                <div className="flex flex-col h-full min-h-0 overflow-hidden">
                    
                    {/* Sidebar Header */}
                    <div className="hidden lg:flex items-center gap-3 px-5 py-4 border-b border-border/70 shrink-0">
                        <Link to="/admin" className="flex items-center gap-3">
                            <Logo className="h-9 w-9 rounded-xl shrink-0"/>
                            <div>
                                <h1 className="font-display text-xl font-black text-foreground leading-tight">
                                    Yojana<span className="text-[#0F6B73]">Setu</span>
                                </h1>
                                <p className="text-[11px] text-muted-foreground font-semibold">
                                    Official Admin Portal
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* Officer Info Card */}
                    <div className="px-4 py-3.5 border-b border-border/70 shrink-0">
                        <div className="flex items-center gap-3 p-3 bg-[#FAFBFC] rounded-2xl border border-border/80 shadow-2xs">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#083337] text-white shrink-0">
                                <ShieldCheck className="h-5 w-5 text-[#F5A623]"/>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-display font-bold text-xs text-foreground truncate">{t('admin.roleLabel') || 'Platform Administrator'}</p>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className="inline-block w-2 h-2 rounded-full bg-[#0F6B73]" />
                                    <span className="text-[11px] text-muted-foreground font-semibold uppercase">{t('admin.role') || 'Admin Officer'}</span>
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
                                    className={cn(
                                        "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all",
                                        isActive
                                            ? "bg-[#0F6B73] text-white shadow-xs"
                                            : "text-muted-foreground hover:bg-[#FAFBFC] hover:text-foreground"
                                    )}
                                >
                                    <Icon className="h-4 w-4"/>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="px-4 py-4 border-t border-border/70 space-y-3 shrink-0">
                        <div className="flex items-center justify-between p-2 rounded-xl bg-[#FAFBFC] border border-border/70 text-xs font-bold">
                            <span className="flex items-center gap-1.5 text-muted-foreground">
                                <Globe className="h-4 w-4 text-[#0F6B73]"/> Language
                            </span>
                            <div className="flex bg-white rounded-lg p-0.5 border border-border/80">
                                <button 
                                    onClick={() => setLanguage('en')}
                                    className={`px-2 py-0.5 text-[10px] font-extrabold rounded-md transition-colors ${language === 'en' ? 'bg-[#0F6B73] text-white' : 'text-muted-foreground'}`}
                                >
                                    EN
                                </button>
                                <button 
                                    onClick={() => setLanguage('hi')}
                                    className={`px-2 py-0.5 text-[10px] font-extrabold rounded-md transition-colors ${language === 'hi' ? 'bg-[#0F6B73] text-white' : 'text-muted-foreground'}`}
                                >
                                    हिंदी
                                </button>
                            </div>
                        </div>

                        <Button 
                            variant="outline" 
                            className="w-full justify-start text-xs font-bold border-border bg-white text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-xl h-10 gap-2" 
                            onClick={handleLogout}
                        >
                            <LogOut className="h-4 w-4"/>
                            {t('admin.logout')}
                        </Button>
                    </div>

                </div>
            </aside>

            {/* Main Content Area */}
            <main className="lg:pl-64 min-h-screen flex flex-col">
                <div className="flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}