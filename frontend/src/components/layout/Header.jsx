import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronRight, Globe, LogIn, LogOut, GraduationCap, Wheat, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

export function Header() {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { language, setLanguage, t } = useLanguage();
    const { user, isAuthenticated, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
        setMobileMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-card/90 backdrop-blur-xl border-b border-border/80 shadow-xs transition-all">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-8 py-3">
                {/* Logo & Brand Identity (Without "AI Powered" Badge) */}
                <Link to="/" className="flex items-center gap-3.5 group focus:outline-none">
                    <Logo className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
                    <div>
                        <span className="font-display text-2xl font-black text-foreground tracking-tight block leading-tight">
                            Yojana<span className="text-[#0F6B73]">Setu</span>
                        </span>
                        <p className="text-[11px] text-muted-foreground font-semibold flex items-center gap-1">
                            <span className="text-[#0F6B73]">Students</span> & <span className="text-[#F5A623]">Farmers</span> Welfare
                        </p>
                    </div>
                </Link>

                {/* Desktop Right Side Controls */}
                <div className="hidden md:flex items-center gap-5">
                    {/* Language Switcher */}
                    <div className="flex items-center bg-muted/70 border border-border/90 rounded-2xl p-1 shadow-inner">
                        <button
                            onClick={() => setLanguage('en')}
                            className={cn(
                                "px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5",
                                language === 'en'
                                    ? "bg-[#0F6B73] text-white shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Globe className="h-3.5 w-3.5" />
                            EN
                        </button>
                        <button
                            onClick={() => setLanguage('hi')}
                            className={cn(
                                "px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all",
                                language === 'hi'
                                    ? "bg-[#0F6B73] text-white shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            हिंदी
                        </button>
                    </div>

                    <div className="h-6 w-px bg-border/80" />

                    {/* Auth Navigation */}
                    {isAuthenticated ? (
                        <div className="flex items-center gap-3">
                            <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'}>
                                <div className="flex items-center gap-2.5 px-4 py-2 bg-[#0F6B73]/10 border border-[#0F6B73]/20 rounded-2xl hover:bg-[#0F6B73]/15 transition-colors cursor-pointer">
                                    {user?.role === 'admin' ? (
                                        <ShieldCheck className="h-4 w-4 text-[#0F6B73]" />
                                    ) : user?.role === 'student' ? (
                                        <GraduationCap className="h-4 w-4 text-[#0F6B73]" />
                                    ) : (
                                        <Wheat className="h-4 w-4 text-[#0F6B73]" />
                                    )}
                                    <span className="text-sm font-extrabold text-[#0F6B73]">{user?.name?.split(' ')[0]}</span>
                                </div>
                            </Link>
                            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 rounded-2xl border-border hover:bg-muted font-bold h-10">
                                <LogOut className="h-4 w-4" />
                                {t('auth.logout')}
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link
                                to="/admin/login"
                                className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-muted-foreground hover:text-[#0F6B73] transition-colors"
                                title={t('auth.adminLink')}
                            >
                                <ShieldCheck className="h-4 w-4" />
                                <span className="hidden lg:inline">{t('auth.adminLink')}</span>
                            </Link>
                            <Link to="/login">
                                <Button variant="ghost" size="sm" className="font-bold text-foreground hover:bg-muted rounded-2xl h-10 px-4">
                                    <LogIn className="h-4 w-4 mr-1.5" />
                                    {t('auth.login.button')}
                                </Button>
                            </Link>
                            <Link to="/register">
                                <Button size="sm" className="gap-2 bg-[#0F6B73] hover:bg-[#0C585F] text-white font-extrabold rounded-2xl shadow-md hover:shadow-lg transition-all px-5 h-10">
                                    {t('nav.getStarted')}
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden text-foreground rounded-2xl"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle Navigation Menu"
                >
                    {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
            </div>

            {/* Mobile Drawer Navigation */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-border/80 bg-card/95 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
                    <nav className="container mx-auto flex flex-col p-5 gap-4">
                        {/* Language Switch */}
                        <div className="flex items-center justify-between p-3.5 bg-muted/50 rounded-2xl border border-border/60">
                            <span className="text-sm font-bold text-foreground flex items-center gap-2">
                                <Globe className="h-4 w-4 text-muted-foreground" />
                                {t('accessibility.language')}
                            </span>
                            <div className="flex items-center bg-card border border-border rounded-xl p-1">
                                <button
                                    onClick={() => setLanguage('en')}
                                    className={cn("px-3 py-1 text-xs font-bold rounded-lg", language === 'en' ? "bg-[#0F6B73] text-white" : "text-muted-foreground")}
                                >
                                    English
                                </button>
                                <button
                                    onClick={() => setLanguage('hi')}
                                    className={cn("px-3 py-1 text-xs font-bold rounded-lg", language === 'hi' ? "bg-[#0F6B73] text-white" : "text-muted-foreground")}
                                >
                                    हिंदी
                                </button>
                            </div>
                        </div>

                        {/* Mobile Auth */}
                        <div className="pt-2 border-t border-border space-y-3">
                            {isAuthenticated ? (
                                <>
                                    <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMobileMenuOpen(false)}>
                                        <div className="flex items-center gap-3 p-3.5 bg-[#0F6B73]/10 rounded-2xl border border-[#0F6B73]/20">
                                            {user?.role === 'student' ? (
                                                <GraduationCap className="h-5 w-5 text-[#0F6B73]" />
                                            ) : user?.role === 'admin' ? (
                                                <ShieldCheck className="h-5 w-5 text-[#0F6B73]" />
                                            ) : (
                                                <Wheat className="h-5 w-5 text-[#0F6B73]" />
                                            )}
                                            <div>
                                                <p className="text-sm font-bold text-foreground">{user?.name}</p>
                                                <p className="text-xs text-muted-foreground capitalize font-medium">{user?.role} Account</p>
                                            </div>
                                        </div>
                                    </Link>
                                    <Button variant="outline" size="lg" className="w-full gap-2 rounded-2xl font-bold" onClick={handleLogout}>
                                        <LogOut className="h-4 w-4" />
                                        {t('auth.logout')}
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                                        <Button size="lg" className="w-full gap-2 bg-[#0F6B73] hover:bg-[#0C585F] font-bold rounded-2xl shadow-md">
                                            {t('nav.getStarted')}
                                            <ChevronRight className="h-5 w-5" />
                                        </Button>
                                    </Link>
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                                        <Button variant="outline" size="lg" className="w-full gap-2 rounded-2xl font-bold">
                                            <LogIn className="h-4 w-4" />
                                            {t('auth.login.button')}
                                        </Button>
                                    </Link>
                                    <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)}>
                                        <Button variant="ghost" size="sm" className="w-full gap-2 text-muted-foreground font-bold">
                                            <ShieldCheck className="h-4 w-4" />
                                            {t('auth.adminLink')}
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
