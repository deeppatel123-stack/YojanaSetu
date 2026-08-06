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
    UserPlus, 
    Mail, 
    Lock, 
    User, 
    AlertCircle, 
    ShieldCheck, 
    ArrowRight,
    GraduationCap,
    Wheat,
    CheckCircle2,
    Sparkles,
    Check
} from 'lucide-react';

export default function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { t, language } = useLanguage();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError(t('auth.passwordMismatch'));
            return;
        }
        if (password.length < 6) {
            setError(t('auth.passwordTooShort'));
            return;
        }
        setIsLoading(true);
        const result = await register({ name, email, password, role });
        setIsLoading(false);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error || 'Registration failed');
        }
    };

    const onboardingSteps = [
        {
            num: '01',
            title: language === 'hi' ? 'प्रोफ़ाइल बनाएं' : 'Create Profile',
            desc: language === 'hi' ? 'छात्र या किसान भूमिका चुनें' : 'Select Student or Farmer role'
        },
        {
            num: '02',
            title: language === 'hi' ? 'योजनाएं खोजें' : 'AI Scheme Match',
            desc: language === 'hi' ? '1,000+ योजनाओं से मिलान' : 'Instant matching with 1,000+ schemes'
        },
        {
            num: '03',
            title: language === 'hi' ? 'आवेदन एवं लाभ' : 'Claim Benefits',
            desc: language === 'hi' ? 'दस्तावेज़ चेकलिस्ट गाइड' : 'Guided document application'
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
                <div className="absolute top-10 right-10 w-80 h-80 bg-[#0F6B73]/10 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#F5A623]/15 rounded-full blur-3xl" />
            </div>

            {/* Main Content Area - Strictly NON-SCROLLING */}
            <main className="flex-1 min-h-0 overflow-hidden relative z-10 container mx-auto px-4 py-1 my-auto flex items-center justify-center">
                <div className="w-full grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    
                    {/* LEFT SIDE: Student & Farmer Focus Graphics (~55% width) */}
                    <div className="lg:col-span-7 space-y-2.5 text-foreground">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-1.5"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#0F6B73]/10 border border-[#0F6B73]/20 text-[#0F6B73] text-[11px] font-extrabold shadow-2xs">
                                <Sparkles className="h-3 w-3 text-[#F5A623]" />
                                <span>{language === 'hi' ? '100% नि:शुल्क नागरिक पंजीकरण' : '100% Free Citizen Registration'}</span>
                            </div>

                            <div className="flex items-center gap-2.5">
                                <Logo className="h-8 w-8 shrink-0" />
                                <h1 className="font-display text-2xl font-black tracking-tight text-foreground">
                                    Yojana<span className="text-[#0F6B73]">Setu</span>
                                </h1>
                            </div>

                            <h2 className="font-display text-lg sm:text-xl font-extrabold text-foreground leading-snug">
                                {language === 'hi'
                                    ? 'छात्रवृत्ति और किसान कल्याण योजनाओं से जुड़ें।'
                                    : 'Join lakhs of Students & Farmers discovering official government benefits.'}
                            </h2>

                            <p className="text-xs text-muted-foreground max-w-md font-medium leading-relaxed">
                                {language === 'hi'
                                    ? 'केवल 2 मिनट में अपना प्रोफ़ाइल बनाएं और अपनी पात्रता जानें।'
                                    : 'Create your account in under 2 minutes. Get instant eligibility matches for scholarships and agricultural subsidies.'}
                            </p>
                        </motion.div>

                        {/* Onboarding Steps */}
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="space-y-1.5 pt-0.5"
                        >
                            {onboardingSteps.map((step, idx) => (
                                <div key={idx} className="p-2 rounded-xl bg-white border border-border/80 shadow-2xs flex items-center gap-3">
                                    <div className="h-7 w-7 rounded-lg bg-[#0F6B73] text-white font-black text-xs flex items-center justify-center shrink-0">
                                        {step.num}
                                    </div>
                                    <div>
                                        <h4 className="font-display font-bold text-xs text-foreground">{step.title}</h4>
                                        <p className="text-[10px] text-muted-foreground font-medium">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Trust Bar */}
                        <div className="flex items-center gap-5 pt-1 text-[11px] font-bold text-muted-foreground border-t border-border/60">
                            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#F5A623]" /> Verified Government Schemes</span>
                            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-[#F5A623]" /> 256-Bit Data Encryption</span>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Perfectly Compact Register Form Card (~45% width) - 100% NON-SCROLLING */}
                    <div className="lg:col-span-5 flex justify-center">
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="w-full max-w-sm"
                        >
                            <Card className="border border-border/90 shadow-elevated bg-white/95 backdrop-blur-xl rounded-2xl p-2 sm:p-3">
                                <CardHeader className="text-center pb-1.5 pt-1">
                                    <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F6B73]/10 text-[#0F6B73] border border-[#0F6B73]/20">
                                        <UserPlus className="h-4.5 w-4.5" />
                                    </div>
                                    <CardTitle className="font-display text-lg font-black text-foreground tracking-tight">
                                        {t('auth.register.title')}
                                    </CardTitle>
                                    <CardDescription className="text-[11px] font-semibold text-muted-foreground">
                                        {t('auth.register.subtitle')}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-2">
                                    <form onSubmit={handleSubmit} className="space-y-1.5">
                                        {error && (
                                            <div className="flex items-center gap-1.5 p-1.5 bg-destructive/10 text-destructive rounded-lg text-[11px] font-bold border border-destructive/20">
                                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                                <span>{error}</span>
                                            </div>
                                        )}

                                        {/* Role Selector */}
                                        <div className="space-y-0.5">
                                            <Label className="text-[11px] font-bold text-foreground">
                                                {t('auth.role')}
                                            </Label>
                                            <div className="grid grid-cols-2 gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => setRole('student')}
                                                    className={`flex items-center justify-center gap-1.5 p-1.5 rounded-lg border-2 font-bold text-[11px] transition-all ${
                                                        role === 'student'
                                                            ? 'border-[#0F6B73] bg-[#0F6B73]/10 text-[#0F6B73]'
                                                            : 'border-border bg-[#FAFBFC] text-muted-foreground hover:text-foreground'
                                                    }`}
                                                >
                                                    <GraduationCap className="h-3.5 w-3.5" />
                                                    <span>{t('auth.roles.student')}</span>
                                                    {role === 'student' && <Check className="h-3 w-3 text-[#0F6B73] ml-auto" />}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => setRole('farmer')}
                                                    className={`flex items-center justify-center gap-1.5 p-1.5 rounded-lg border-2 font-bold text-[11px] transition-all ${
                                                        role === 'farmer'
                                                            ? 'border-[#F5A623] bg-[#F5A623]/15 text-amber-900'
                                                            : 'border-border bg-[#FAFBFC] text-muted-foreground hover:text-foreground'
                                                    }`}
                                                >
                                                    <Wheat className="h-3.5 w-3.5 text-[#F5A623]" />
                                                    <span>{t('auth.roles.farmer')}</span>
                                                    {role === 'farmer' && <Check className="h-3 w-3 text-[#F5A623] ml-auto" />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Full Name */}
                                        <div className="space-y-0.5">
                                            <Label htmlFor="name" className="text-[11px] font-bold text-foreground">
                                                {t('auth.name')}
                                            </Label>
                                            <div className="relative flex items-center rounded-lg border-2 border-border bg-[#FAFBFC] focus-within:border-[#0F6B73] focus-within:ring-2 focus-within:ring-[#0F6B73]/10 transition-all">
                                                <User className="h-3.5 w-3.5 text-[#0F6B73] ml-2.5 shrink-0" />
                                                <Input
                                                    id="name"
                                                    type="text"
                                                    placeholder={t('auth.placeholderName')}
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    className="h-8 border-0 bg-transparent text-[11px] focus-visible:ring-0 focus-visible:ring-offset-0 font-medium pl-2"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div className="space-y-0.5">
                                            <Label htmlFor="email" className="text-[11px] font-bold text-foreground">
                                                {t('auth.email')}
                                            </Label>
                                            <div className="relative flex items-center rounded-lg border-2 border-border bg-[#FAFBFC] focus-within:border-[#0F6B73] focus-within:ring-2 focus-within:ring-[#0F6B73]/10 transition-all">
                                                <Mail className="h-3.5 w-3.5 text-[#0F6B73] ml-2.5 shrink-0" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder={t('auth.placeholderEmail')}
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="h-8 border-0 bg-transparent text-[11px] focus-visible:ring-0 focus-visible:ring-offset-0 font-medium pl-2"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Password */}
                                        <div className="space-y-0.5">
                                            <Label htmlFor="password" className="text-[11px] font-bold text-foreground">
                                                {t('auth.password')}
                                            </Label>
                                            <div className="relative flex items-center rounded-lg border-2 border-border bg-[#FAFBFC] focus-within:border-[#0F6B73] focus-within:ring-2 focus-within:ring-[#0F6B73]/10 transition-all">
                                                <Lock className="h-3.5 w-3.5 text-[#0F6B73] ml-2.5 shrink-0" />
                                                <Input
                                                    id="password"
                                                    type="password"
                                                    placeholder={t('auth.placeholderCreatePassword')}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    className="h-8 border-0 bg-transparent text-[11px] focus-visible:ring-0 focus-visible:ring-offset-0 font-medium pl-2"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Confirm Password */}
                                        <div className="space-y-0.5">
                                            <Label htmlFor="confirmPassword" className="text-[11px] font-bold text-foreground">
                                                {t('auth.confirmPassword')}
                                            </Label>
                                            <div className="relative flex items-center rounded-lg border-2 border-border bg-[#FAFBFC] focus-within:border-[#0F6B73] focus-within:ring-2 focus-within:ring-[#0F6B73]/10 transition-all">
                                                <Lock className="h-3.5 w-3.5 text-[#0F6B73] ml-2.5 shrink-0" />
                                                <Input
                                                    id="confirmPassword"
                                                    type="password"
                                                    placeholder={t('auth.placeholderConfirmPassword')}
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                    className="h-8 border-0 bg-transparent text-[11px] focus-visible:ring-0 focus-visible:ring-offset-0 font-medium pl-2"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <Button 
                                            type="submit" 
                                            className="w-full h-8.5 text-xs font-extrabold rounded-xl bg-[#0F6B73] hover:bg-[#0C585F] text-white shadow-md transition-all gap-1.5 mt-1" 
                                            disabled={isLoading}
                                        >
                                            {isLoading ? t('auth.creatingAccount') : (
                                                <>
                                                    <span>{t('auth.register.button')}</span>
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </>
                                            )}
                                        </Button>
                                    </form>

                                    {/* Footer Link */}
                                    <div className="pt-1.5 text-center text-[11px] text-muted-foreground space-y-0.5 border-t border-border/80">
                                        <div>
                                            {t('auth.register.hasAccount')}{' '}
                                            <Link to="/login" className="text-[#0F6B73] font-bold hover:underline">
                                                {t('auth.register.loginLink')}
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
            <footer className="shrink-0 py-1.5 text-center text-[11px] text-muted-foreground font-medium border-t border-border/60 bg-card/50 backdrop-blur-md">
                © {new Date().getFullYear()} YojanaSetu · Student & Farmer Benefit Discovery Platform
            </footer>
        </div>
    );
}
