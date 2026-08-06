import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import {
    Shield,
    Search,
    FileCheck,
    ClipboardList,
    ArrowRight,
    Users,
    FileX,
    Clock,
    CheckCircle2,
    TrendingUp,
    BadgeCheck,
    Sparkles,
    Star,
    Quote,
    Calendar,
    MapPin,
    Wallet,
    Briefcase,
    GraduationCap,
    Accessibility,
    Home,
    Tags,
} from 'lucide-react';

export default function Landing() {
    const { t } = useLanguage();

    const features = [
        {
            icon: Search,
            titleKey: 'features.discovery.title',
            descKey: 'features.discovery.desc',
        },
        {
            icon: FileCheck,
            titleKey: 'features.eligibility.title',
            descKey: 'features.eligibility.desc',
        },
        {
            icon: ClipboardList,
            titleKey: 'features.documents.title',
            descKey: 'features.documents.desc',
        },
        {
            icon: Clock,
            titleKey: 'features.actions.title',
            descKey: 'features.actions.desc',
        },
    ];

    const problems = [
        {
            icon: FileX,
            titleKey: 'problem.complex.title',
            descKey: 'problem.complex.desc',
        },
        {
            icon: Users,
            titleKey: 'problem.middlemen.title',
            descKey: 'problem.middlemen.desc',
        },
        {
            icon: Search,
            titleKey: 'problem.awareness.title',
            descKey: 'problem.awareness.desc',
        },
    ];

    const stats = [
        { value: '1000+', labelKey: 'stats.schemes', icon: FileCheck },
        { value: '10L+', labelKey: 'stats.citizens', icon: Users },
        { value: '₹500Cr+', labelKey: 'stats.benefits', icon: TrendingUp },
        { value: '29', labelKey: 'stats.states', icon: Shield },
    ];

    const steps = [
        { step: '1', titleKey: 'howItWorks.step1.title', descKey: 'howItWorks.step1.desc', icon: Users },
        { step: '2', titleKey: 'howItWorks.step2.title', descKey: 'howItWorks.step2.desc', icon: Search },
        { step: '3', titleKey: 'howItWorks.step3.title', descKey: 'howItWorks.step3.desc', icon: FileCheck },
        { step: '4', titleKey: 'howItWorks.step4.title', descKey: 'howItWorks.step4.desc', icon: ClipboardList },
    ];

    const detailFields = [
        { icon: Calendar, labelKey: 'profile.age', descKey: 'landing.detailsDesc.age' },
        { icon: Users, labelKey: 'profile.gender', descKey: 'landing.detailsDesc.gender' },
        { icon: Tags, labelKey: 'profile.category', descKey: 'landing.detailsDesc.category' },
        { icon: Accessibility, labelKey: 'profile.disability', descKey: 'landing.detailsDesc.disability' },
        { icon: MapPin, labelKey: 'profile.state', descKey: 'landing.detailsDesc.state' },
        { icon: Wallet, labelKey: 'profile.income', descKey: 'landing.detailsDesc.income' },
        { icon: Briefcase, labelKey: 'profile.occupation', descKey: 'landing.detailsDesc.occupation' },
        { icon: GraduationCap, labelKey: 'profile.education', descKey: 'landing.detailsDesc.education' },
        { icon: Home, labelKey: 'profile.familyStatus', descKey: 'landing.detailsDesc.familyStatus' },
    ];

    const testimonials = [
        {
            quoteKey: 'testimonials.q1',
            nameKey: 'testimonials.q1.name',
            roleKey: 'testimonials.q1.role',
            initial: 'P',
            avatarClass: 'bg-primary/10 text-primary',
        },
        {
            quoteKey: 'testimonials.q2',
            nameKey: 'testimonials.q2.name',
            roleKey: 'testimonials.q2.role',
            initial: 'R',
            avatarClass: 'bg-secondary text-secondary-foreground',
        },
        {
            quoteKey: 'testimonials.q3',
            nameKey: 'testimonials.q3.name',
            roleKey: 'testimonials.q3.role',
            initial: 'A',
            avatarClass: 'bg-success/10 text-success',
        },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-background font-sans">
            {/* Hero Section - Solid Deep Teal (No Gradients, No Heavy Animations) */}
            <section className="relative bg-primary text-primary-foreground border-b-2 border-primary/20">
                <div className="container relative mx-auto px-4 py-12 md:py-16">
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center mb-10">
                        {/* Left: Copy */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full mb-5 font-bold text-sm shadow-sm">
                                <BadgeCheck className="h-4 w-4"/>
                                {t('landing.badge')}
                            </div>

                            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.25rem] font-extrabold text-white mb-5 leading-[1.08] tracking-tight">
                                {t('landing.hero.title1')}{' '}
                                <span className="text-secondary">{t('landing.hero.title2')}</span>
                            </h1>

                            <p className="text-lg md:text-xl text-white/90 mb-7 max-w-xl leading-relaxed font-medium">
                                {t('landing.hero.subtitle')}
                                <span className="font-bold text-white"> {t('landing.hero.schemes')} </span>
                                {t('landing.hero.subtitleEnd')}
                            </p>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                                <Link to="/register">
                                    <Button variant="secondary" size="lg" className="gap-2 px-8 font-bold rounded-xl h-12 shadow-sm text-base">
                                        {t('landing.cta.start')}
                                        <ArrowRight className="h-5 w-5"/>
                                    </Button>
                                </Link>
                                <Link to="/dashboard/schemes">
                                    <Button variant="outline" size="lg" className="border-2 border-white/30 bg-white/10 text-white hover:bg-white hover:text-primary font-bold rounded-xl h-12 text-base">
                                        {t('landing.cta.explore')}
                                    </Button>
                                </Link>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                                <div className="flex items-center gap-2 text-white/90">
                                    <CheckCircle2 className="h-5 w-5 text-secondary"/>
                                    <span className="text-sm font-semibold">{t('landing.trust.free')}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/90">
                                    <CheckCircle2 className="h-5 w-5 text-secondary"/>
                                    <span className="text-sm font-semibold">{t('landing.trust.noReg')}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/90">
                                    <CheckCircle2 className="h-5 w-5 text-secondary"/>
                                    <span className="text-sm font-semibold">{t('landing.trust.instant')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Brand Card */}
                        <div className="hidden lg:block">
                            <div className="relative bg-white/10 border-2 border-white/20 rounded-3xl p-8 flex flex-col items-center gap-6 shadow-md backdrop-blur-sm">
                                <svg viewBox="0 0 64 56" className="h-32 w-auto" aria-hidden="true">
                                    <rect x="3" y="43" width="58" height="6" rx="3" fill="#ffffff" fillOpacity="0.9"/>
                                    <rect x="8" y="13" width="5" height="30" rx="2.5" fill="#ffffff"/>
                                    <rect x="51" y="13" width="5" height="30" rx="2.5" fill="#ffffff"/>
                                    <line x1="20" y1="26" x2="20" y2="43" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2"/>
                                    <line x1="44" y1="26" x2="44" y2="43" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2"/>
                                    <path d="M13 19 L30 45 L53 16" fill="none" stroke="#f5a623" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>

                                <p className="font-display text-base font-bold text-white text-center leading-snug">
                                    {t('landing.hero.caption')}
                                </p>

                                <div className="flex flex-wrap items-center justify-center gap-3">
                                    <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-white">
                                        <FileCheck className="h-4 w-4 text-secondary"/>
                                        {t('landing.heroChips.schemes')}
                                    </span>
                                    <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-white">
                                        <Clock className="h-4 w-4 text-secondary"/>
                                        {t('landing.heroChips.setup')}
                                    </span>
                                    <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-white">
                                        <CheckCircle2 className="h-4 w-4 text-secondary"/>
                                        {t('landing.trust.free')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Strip */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 border-t border-white/20 pt-8">
                        {stats.map((stat) => {
                            const Icon = stat.icon;
                            return (
                                <div key={stat.labelKey} className="flex items-center gap-3.5">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 border border-white/20 shrink-0">
                                        <Icon className="h-5 w-5 text-secondary"/>
                                    </div>
                                    <div>
                                        <p className="font-display text-2xl font-extrabold text-white leading-none">
                                            {stat.value}
                                        </p>
                                        <p className="text-xs text-white/80 mt-1 font-semibold">{t(stat.labelKey)}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Problem Section - Flat Cards */}
            <section className="py-16 bg-muted/40">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <span className="inline-flex items-center gap-2 text-destructive font-bold text-xs uppercase tracking-wider mb-2">
                            <FileX className="h-4 w-4"/>
                            {t('problem.label')}
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-3">
                            {t('problem.title')}
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto font-medium">
                            {t('problem.subtitle')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {problems.map((problem) => {
                            const Icon = problem.icon;
                            return (
                                <Card key={problem.titleKey} className="border-2 border-border bg-card shadow-card rounded-3xl">
                                    <CardContent className="p-6">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive mb-4">
                                            <Icon className="h-6 w-6"/>
                                        </div>
                                        <h3 className="font-display text-lg font-bold text-foreground mb-2">
                                            {t(problem.titleKey)}
                                        </h3>
                                        <p className="text-muted-foreground text-xs sm:text-sm font-medium leading-relaxed">{t(problem.descKey)}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                            <BadgeCheck className="h-4 w-4"/>
                            {t('features.label')}
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-3">
                            {t('features.title')}
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto font-medium">
                            {t('features.subtitle')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <Card key={feature.titleKey} className="bg-card border-2 border-border shadow-card rounded-3xl">
                                    <CardContent className="p-6">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground mb-4">
                                            <Icon className="h-6 w-6"/>
                                        </div>
                                        <h3 className="font-display text-base font-bold text-foreground mb-2">
                                            {t(feature.titleKey)}
                                        </h3>
                                        <p className="text-muted-foreground text-xs leading-relaxed font-medium">{t(feature.descKey)}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-16 bg-muted/40 border-y-2 border-border">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                            <Sparkles className="h-4 w-4"/>
                            {t('howItWorks.label')}
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-3">
                            {t('howItWorks.title')}
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto font-medium">
                            {t('howItWorks.subtitle')}
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((s) => {
                            const Icon = s.icon;
                            return (
                                <Card key={s.step} className="border-2 border-border bg-card shadow-card rounded-3xl relative">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
                                                <Icon className="h-5 w-5"/>
                                            </div>
                                            <span className="font-display text-2xl font-black text-muted-foreground/40">
                                                0{s.step}
                                            </span>
                                        </div>
                                        <h3 className="font-display text-base font-bold text-foreground mb-2">
                                            {t(s.titleKey)}
                                        </h3>
                                        <p className="text-muted-foreground text-xs leading-relaxed font-medium">{t(s.descKey)}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider mb-2">
                            <Star className="h-4 w-4 text-amber-500 fill-amber-500"/>
                            {t('testimonials.label')}
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-3">
                            {t('testimonials.title')}
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto font-medium">
                            {t('testimonials.subtitle')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((test, idx) => (
                            <Card key={idx} className="border-2 border-border bg-card shadow-card rounded-3xl">
                                <CardContent className="p-6 space-y-4">
                                    <Quote className="h-8 w-8 text-primary/30"/>
                                    <p className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
                                        "{t(test.quoteKey)}"
                                    </p>
                                    <div className="flex items-center gap-3 pt-2 border-t border-border">
                                        <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-sm ${test.avatarClass}`}>
                                            {test.initial}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-foreground">{t(test.nameKey)}</p>
                                            <p className="text-xs text-muted-foreground font-medium">{t(test.roleKey)}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4 text-center max-w-3xl">
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4">
                        Ready to Find Your Government Schemes?
                    </h2>
                    <p className="text-white/85 text-base mb-8 font-medium">
                        Create your profile in less than 2 minutes and explore all eligible benefits today.
                    </p>
                    <Link to="/register">
                        <Button variant="secondary" size="lg" className="gap-2 px-8 h-12 font-bold rounded-xl text-base shadow-md">
                            Get Started Free
                            <ArrowRight className="h-5 w-5"/>
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
