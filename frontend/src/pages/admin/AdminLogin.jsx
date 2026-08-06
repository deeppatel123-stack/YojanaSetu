import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Logo } from '@/components/Logo';
import { 
    ShieldCheck, 
    Mail, 
    Lock, 
    AlertCircle, 
    FileText, 
    Users, 
    TrendingUp,
    ArrowRight,
    LockKeyhole,
    Check,
    Shield
} from 'lucide-react';

export default function AdminLogin() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { t, language } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const result = await login(email, password);
        setIsLoading(false);
        if (result.success) {
            navigate('/admin');
        } else {
            setError(result.error || t('auth.login.failed'));
        }
    };

    const adminCapabilities = [
        {
            icon: FileText,
            title: language === 'hi' ? 'योजना प्रबंधन' : 'Scheme Catalog Control',
            desc: language === 'hi' ? 'छात्र एवं किसान योजनाएं अपडेट करें' : 'Manage student scholarships & farmer subsidies'
        },
        {
            icon: Users,
            title: language === 'hi' ? 'उपयोगकर्ता ऑडिट' : 'User Audit Metrics',
            desc: language === 'hi' ? 'छात्रों और किसानों के आंकड़े देखें' : 'Monitor student & farmer registration trends'
        },
        {
            icon: TrendingUp,
            title: language === 'hi' ? 'पात्रता विश्लेषिकी' : 'Eligibility Analytics',
            desc: language === 'hi' ? 'लाभ वितरण रुझान' : 'Live applicant & scheme match ratios'
        },
        {
            icon: LockKeyhole,
            title: language === 'hi' ? 'सुरक्षित अधिकारी सत्र' : 'Protected Endpoint Access',
            desc: language === 'hi' ? 'रोल-आधारित सुरक्षा' : 'Encrypted administrative governance'
        }
    ];

    return (
        <div className="h-screen w-screen overflow-hidden flex flex-col justify-between bg-[#FAFBFC] font-sans relative">
            {/* Top Navigation Header */}
            <div className="shrink-0 z-20">
                <Header />
            </div>

            {/* Background Ambient Glows */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#0F6B73]/10 rounded-full blur-3xl" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F5A623]/15 rounded-full blur-3xl" />
            </div>

            {/* Main Content Area - Strictly non-scrolling fit */}
            <main className="flex-1 min-h-0 overflow-hidden relative z-10 container mx-auto px-4 py-2 my-auto flex items-center justify-center">
                <div className="w-full grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    
                    {/* LEFT SIDE: Hero & Branding (~55% width) */}
                    <div className="lg:col-span-7 space-y-3 text-foreground">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-2"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F6B73]/10 border border-[#0F6B73]/20 text-[#0F6B73] text-xs font-extrabold shadow-2xs">
                                <ShieldCheck className="h-3.5 w-3.5 text-[#F5A623]" />
                                <span>{language === 'hi' ? 'प्रशासनिक अधिकारी पोर्टल' : 'Official Administration & Governance Portal'}</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Logo className="h-9 w-9 shrink-0" />
                                <h1 className="font-display text-3xl font-black tracking-tight text-foreground">
                                    Yojana<span className="text-[#0F6B73]">Setu</span> <span className="text-xs font-bold text-muted-foreground">Admin</span>
                                </h1>
                            </div>

                            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-foreground leading-snug">
                                {language === 'hi'
                                    ? 'योजनासेतु प्रशासनिक डैशबोर्ड में आपका स्वागत है।'
                                    : 'Secure Officer Portal for Student & Farmer Welfare Schemes'}
                            </h2>

                            <p className="text-xs sm:text-sm text-muted-foreground max-w-lg font-medium leading-relaxed">
                                {language === 'hi'
                                    ? 'छात्र छात्रवृत्ति और कृषि सब्सिडी योजनाओं का प्रबंधन करें।'
                                    : 'Authorized administrative entrance for managing student scholarship databases, farmer subsidies, and citizen audit metrics.'}
                            </p>
                        </motion.div>

                        {/* 4 Admin Capability Cards Grid */}
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="grid sm:grid-cols-2 gap-3 pt-1"
                        >
                            {adminCapabilities.map((item, index) => {
                                const IconComp = item.icon;
                                return (
                                    <div key={index} className="p-3 rounded-2xl bg-white border border-border/80 shadow-xs space-y-1">
                                        <div className="flex items-center gap-2">
                                            <div className="p-1.5 rounded-xl bg-[#0F6B73]/10 text-[#0F6B73] shrink-0">
                                                <IconComp className="h-3.5 w-3.5" />
                                            </div>
                                            <h4 className="font-display font-bold text-xs text-foreground">{item.title}</h4>
                                        </div>
                                        <p className="text-[11px] text-muted-foreground font-medium pl-0.5">{item.desc}</p>
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* Trust Bar */}
                        <div className="flex items-center gap-6 pt-1 text-xs font-bold text-muted-foreground border-t border-border/60">
                            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-[#F5A623]" /> Authorized Officer Access Only</span>
                            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#F5A623]" /> Role-Based Access Control</span>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Compact Admin Login Card (~45% width) */}
                    <div className="lg:col-span-5 flex justify-center">
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="w-full max-w-sm"
                        >
                            <Card className="border border-border/90 shadow-elevated bg-white/95 backdrop-blur-xl rounded-3xl p-2 sm:p-4">
                                <CardHeader className="text-center pb-2 pt-1">
                                    <div className="mx-auto mb-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F6B73]/10 text-[#0F6B73] border border-[#0F6B73]/20">
                                        <ShieldCheck className="h-5 w-5" />
                                    </div>
                                    <CardTitle className="font-display text-xl font-black text-foreground tracking-tight">
                                        {t('admin.loginTitle')}
                                    </CardTitle>
                                    <CardDescription className="text-xs font-semibold text-muted-foreground">
                                        {t('admin.loginDesc')}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-3">
                                    <form onSubmit={handleSubmit} className="space-y-3">
                                        {error && (
                                            <div className="flex items-center gap-2 p-2 bg-destructive/10 text-destructive rounded-xl text-xs font-bold border border-destructive/20">
                                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                                <span>{error}</span>
                                            </div>
                                        )}

                                        {/* Email Input */}
                                        <div className="space-y-1">
                                            <Label htmlFor="email" className="text-xs font-bold text-foreground">
                                                {t('auth.email')}
                                            </Label>
                                            <div className="relative flex items-center rounded-xl border-2 border-border bg-[#FAFBFC] focus-within:border-[#0F6B73] focus-within:ring-2 focus-within:ring-[#0F6B73]/10 transition-all">
                                                <Mail className="h-4 w-4 text-[#0F6B73] ml-3 shrink-0" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder={t('auth.placeholderEmail')}
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="h-9 border-0 bg-transparent text-xs focus-visible:ring-0 focus-visible:ring-offset-0 font-medium pl-2"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Password Input */}
                                        <div className="space-y-1">
                                            <Label htmlFor="password" className="text-xs font-bold text-foreground">
                                                {t('auth.password')}
                                            </Label>
                                            <div className="relative flex items-center rounded-xl border-2 border-border bg-[#FAFBFC] focus-within:border-[#0F6B73] focus-within:ring-2 focus-within:ring-[#0F6B73]/10 transition-all">
                                                <Lock className="h-4 w-4 text-[#0F6B73] ml-3 shrink-0" />
                                                <Input
                                                    id="password"
                                                    type="password"
                                                    placeholder={t('auth.placeholderPassword')}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    className="h-9 border-0 bg-transparent text-xs focus-visible:ring-0 focus-visible:ring-offset-0 font-medium pl-2"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <Button 
                                            type="submit" 
                                            className="w-full h-10 text-xs font-extrabold rounded-xl bg-[#0F6B73] hover:bg-[#0C585F] text-white shadow-md transition-all gap-2 mt-1" 
                                            disabled={isLoading}
                                        >
                                            {isLoading ? t('auth.loggingIn') : (
                                                <>
                                                    <span>{t('admin.loginButton')}</span>
                                                    <ArrowRight className="h-4 w-4" />
                                                </>
                                            )}
                                        </Button>
                                    </form>

                                    {/* Footer Links */}
                                    <div className="pt-2 text-center text-xs text-muted-foreground space-y-1 border-t border-border/80">
                                        <div>
                                            {t('admin.noAccount')}{' '}
                                            <Link to="/admin/register" className="text-[#0F6B73] font-bold hover:underline">
                                                {t('admin.registerLink')}
                                            </Link>
                                        </div>
                                        <div>
                                            <Link to="/login" className="text-muted-foreground hover:text-[#0F6B73] font-semibold hover:underline">
                                                {t('admin.userLoginLink')}
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>

                </div>
            </main>

            {/* Bottom Footer Bar */}
            <footer className="shrink-0 py-2 text-center text-[11px] text-muted-foreground font-medium border-t border-border/60 bg-card/50 backdrop-blur-md">
                © {new Date().getFullYear()} YojanaSetu · Official Administration & Governance Portal
            </footer>
        </div>
    );
}