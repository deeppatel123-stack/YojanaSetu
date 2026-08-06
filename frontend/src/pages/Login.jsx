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
    LogIn, 
    Mail, 
    Lock, 
    AlertCircle, 
    ShieldCheck, 
    ArrowRight,
    Sparkles,
    CheckCircle2,
    Shield,
    Bot,
    GraduationCap,
    Wheat,
    Landmark,
    FileCheck,
    Check
} from 'lucide-react';

export default function Login() {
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
            navigate('/dashboard');
        } else {
            setError(result.error || 'Login failed');
        }
    };

    const highlights = [
        {
            icon: Landmark,
            title: language === 'hi' ? '1000+ सरकारी योजनाएं' : '1000+ Government Schemes',
            desc: language === 'hi' ? 'केंद्र और राज्य स्तरीय योजनाएं' : 'Central & State level welfare catalog'
        },
        {
            icon: Bot,
            title: language === 'hi' ? 'एआई सुझाव' : 'AI Recommendations',
            desc: language === 'hi' ? 'पात्रता का सटीक मूल्यांकन' : 'Instant profile matching'
        },
        {
            icon: FileCheck,
            title: language === 'hi' ? 'एप्लिकेशन ट्रैकिंग' : 'Track Applications',
            desc: language === 'hi' ? 'दस्तावेज़ चेकलिस्ट गाइड' : 'Step-by-step guidance'
        },
        {
            icon: ShieldCheck,
            title: language === 'hi' ? 'पात्रता जांचकर्ता' : 'Eligibility Checker',
            desc: language === 'hi' ? '100% निःशुल्क सेवा' : '100% free citizen service'
        }
    ];

    return (
        <div className="h-screen w-screen overflow-hidden flex flex-col justify-between bg-background font-sans">
            {/* Top Site Navigation Header */}
            <div className="shrink-0">
                <Header />
            </div>

            {/* Seamless Ambient Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-2/3 h-full bg-gradient-to-r from-primary/95 via-primary/80 to-transparent opacity-95 hidden lg:block" />
                <div className="absolute -top-32 left-1/4 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute top-1/3 -left-32 h-[26rem] w-[26rem] rounded-full bg-secondary/20 blur-3xl" />
                <div className="absolute bottom-10 right-10 h-[24rem] w-[24rem] rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:32px_32px]" />
            </div>

            {/* Main Content Area - Strictly non-scrolling fit */}
            <main className="flex-1 h-[calc(100vh-6.5rem)] overflow-hidden relative z-10 container mx-auto px-4 py-2 my-auto flex items-center justify-center">
                <div className="w-full grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    
                    {/* LEFT SIDE: Hero & Branding (~55% width) */}
                    <div className="lg:col-span-7 space-y-4 text-foreground lg:text-white">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-2.5"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-secondary text-xs font-bold backdrop-blur-md">
                                <Sparkles className="h-3.5 w-3.5 text-secondary" />
                                <span>{language === 'hi' ? 'सरकारी योजनाएं अब आसान' : 'Government Benefits Made Simple'}</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Logo className="h-9 w-9 text-secondary shrink-0" />
                                <h1 className="font-display text-3xl xl:text-4xl font-black tracking-tight text-foreground lg:text-white">
                                    Yojana<span className="text-secondary">Setu</span>
                                </h1>
                            </div>

                            <p className="text-xs sm:text-sm text-muted-foreground lg:text-white/85 max-w-lg font-medium leading-relaxed">
                                {language === 'hi'
                                    ? 'छात्रों और किसानों के लिए भारत का प्रमुख एआई-संचालित डिजिटल केसवर्कर प्लेटफ़ॉर्म।'
                                    : 'India’s premier AI-powered digital caseworker for Students & Farmers. Match and claim government schemes.'}
                            </p>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold text-foreground lg:text-white">
                                    <GraduationCap className="h-3.5 w-3.5 text-secondary" />
                                    <span>{language === 'hi' ? 'छात्रों के लिए' : 'For Students'}</span>
                                </div>
                                <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold text-foreground lg:text-white">
                                    <Wheat className="h-3.5 w-3.5 text-secondary" />
                                    <span>{language === 'hi' ? 'किसानों के लिए' : 'For Farmers'}</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* 4 Feature Highlights Grid */}
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="grid sm:grid-cols-2 gap-3"
                        >
                            {highlights.map((h, index) => {
                                const Icon = h.icon;
                                return (
                                    <div key={index} className="p-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-foreground lg:text-white">
                                        <div className="flex items-center gap-2.5 mb-1">
                                            <div className="p-1.5 rounded-xl bg-secondary text-secondary-foreground shrink-0">
                                                <Icon className="h-3.5 w-3.5" />
                                            </div>
                                            <h4 className="font-display font-bold text-xs text-foreground lg:text-white">{h.title}</h4>
                                        </div>
                                        <p className="text-[11px] text-muted-foreground lg:text-white/80 font-medium pl-0.5">{h.desc}</p>
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* Trust Indicators */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="flex items-center gap-5 pt-1 border-t border-white/15 text-[11px] font-bold text-muted-foreground lg:text-white/90"
                        >
                            <span className="flex items-center gap-1">
                                <Check className="h-3.5 w-3.5 text-secondary" />
                                1000+ Schemes
                            </span>
                            <span className="flex items-center gap-1">
                                <Shield className="h-3.5 w-3.5 text-secondary" />
                                100% Secure
                            </span>
                            <span className="flex items-center gap-1">
                                <CheckCircle2 className="h-3.5 w-3.5 text-secondary" />
                                Free Service
                            </span>
                        </motion.div>
                    </div>

                    {/* RIGHT SIDE: Compact Authentication Card (~45% width) */}
                    <div className="lg:col-span-5 flex justify-center">
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="w-full max-w-sm"
                        >
                            <Card className="border-2 border-border/80 shadow-elevated bg-card/95 backdrop-blur-xl rounded-[2rem] p-2 sm:p-3">
                                <CardHeader className="text-center pb-2 pt-1">
                                    <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary border-2 border-primary/20">
                                        <LogIn className="h-5 w-5" />
                                    </div>
                                    <CardTitle className="font-display text-xl font-extrabold text-foreground tracking-tight">
                                        {t('auth.login.title')}
                                    </CardTitle>
                                    <CardDescription className="text-xs font-medium text-muted-foreground">
                                        {t('auth.login.subtitle')}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-3">
                                    <form onSubmit={handleSubmit} className="space-y-3">
                                        {error && (
                                            <div className="flex items-center gap-2 p-2 bg-destructive/10 text-destructive rounded-xl text-xs font-semibold border border-destructive/20">
                                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                                <span>{error}</span>
                                            </div>
                                        )}

                                        {/* Email Input */}
                                        <div className="space-y-1">
                                            <Label htmlFor="email" className="text-xs font-bold text-foreground">
                                                {t('auth.email')}
                                            </Label>
                                            <div className="relative flex items-center rounded-xl border-2 border-border bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all">
                                                <Mail className="h-4 w-4 text-primary ml-3 shrink-0" />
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
                                            <div className="relative flex items-center rounded-xl border-2 border-border bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all">
                                                <Lock className="h-4 w-4 text-primary ml-3 shrink-0" />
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

                                        {/* Button */}
                                        <Button 
                                            type="submit" 
                                            className="w-full h-10 text-xs font-extrabold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-all gap-2" 
                                            disabled={isLoading}
                                        >
                                            {isLoading ? t('auth.loggingIn') : (
                                                <>
                                                    <span>{t('auth.login.button')}</span>
                                                    <ArrowRight className="h-4 w-4" />
                                                </>
                                            )}
                                        </Button>
                                    </form>

                                    {/* Footer Links */}
                                    <div className="pt-2 text-center text-xs text-muted-foreground space-y-1.5 border-t border-border">
                                        <div>
                                            {t('auth.login.noAccount')}{' '}
                                            <Link to="/register" className="text-primary font-bold hover:underline">
                                                {t('auth.login.registerLink')}
                                            </Link>
                                        </div>
                                        <div className="flex items-center justify-center">
                                            <Link to="/admin/login" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary font-semibold hover:underline">
                                                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                                                {t('auth.adminLink')}
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>

                </div>
            </main>

            {/* Bottom Footer */}
            <footer className="shrink-0 py-2 text-center text-[11px] text-muted-foreground font-medium border-t border-border/60 bg-card/50 backdrop-blur-md">
                © {new Date().getFullYear()} YojanaSetu · National Public Services Platform
            </footer>
        </div>
    );
}
