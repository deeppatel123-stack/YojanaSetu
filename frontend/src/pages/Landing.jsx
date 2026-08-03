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
    return (<div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        {/* Flat geometric decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full border-[28px] border-white/[0.06]"/>
          <div className="absolute top-40 -left-24 h-72 w-72 rounded-full border-[22px] border-white/[0.05]"/>
          <div className="absolute top-24 left-[55%] h-2.5 w-2.5 rounded-full bg-white/40"/>
          <div className="absolute bottom-40 left-[62%] h-2 w-2 rounded-full bg-secondary-bright/50"/>
        </div>

        <div className="container relative mx-auto px-4 py-10 md:py-12 lg:py-14">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center mb-10">
            {/* Left: copy */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full mb-5 font-bold text-sm">
                <BadgeCheck className="h-4 w-4"/>
                {t('landing.badge')}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.25rem] font-extrabold text-white mb-5 leading-[1.08]">
                {t('landing.hero.title1')}
                <span className="relative inline-block mt-1">
                  <span className="relative z-10 text-secondary-bright">{t('landing.hero.title2')}</span>
                  <span className="absolute left-0 right-0 -bottom-1.5 h-2 bg-secondary-bright/40 rounded-full"/>
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/90 mb-7 max-w-xl leading-relaxed">
                {t('landing.hero.subtitle')}
                <span className="font-bold text-white"> {t('landing.hero.schemes')} </span>
                {t('landing.hero.subtitleEnd')}
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                <Link to="/profile">
                  <Button variant="secondary" size="lg" className="gap-2 px-8 font-bold hover-lift">
                    {t('landing.cta.start')}
                    <ArrowRight className="h-5 w-5"/>
                  </Button>
                </Link>
                <Link to="/schemes">
                  <Button variant="outline" size="lg" className="border-2 border-white/30 bg-white/5 text-white hover:bg-white hover:text-primary font-semibold">
                    {t('landing.cta.explore')}
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-secondary-bright"/>
                  <span className="text-sm font-medium">{t('landing.trust.free')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-secondary-bright"/>
                  <span className="text-sm font-medium">{t('landing.trust.noReg')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-secondary-bright"/>
                  <span className="text-sm font-medium">{t('landing.trust.instant')}</span>
                </div>
              </div>
            </div>

            {/* Right: brand illustration */}
            <div className="hidden lg:block animate-fade-in animate-delay-200">
              <div className="relative bg-white/[0.07] border border-white/15 rounded-3xl px-8 py-9 flex flex-col items-center gap-6">
                {/* Bridge mark */}
                <svg viewBox="0 0 64 56" className="h-36 w-auto" aria-hidden="true">
                  <rect x="3" y="43" width="58" height="6" rx="3" fill="#ffffff" fillOpacity="0.9"/>
                  <rect x="8" y="13" width="5" height="30" rx="2.5" fill="#ffffff"/>
                  <rect x="51" y="13" width="5" height="30" rx="2.5" fill="#ffffff"/>
                  <line x1="20" y1="26" x2="20" y2="43" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2"/>
                  <line x1="44" y1="26" x2="44" y2="43" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2"/>
                  <path d="M13 19 L30 45 L53 16" fill="none" stroke="#ffc24d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>

                <p className="font-display text-base font-bold text-white text-center leading-snug">
                  {t('landing.hero.caption')}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-sm font-semibold text-white">
                    <FileCheck className="h-4 w-4 text-secondary-bright"/>
                    {t('landing.heroChips.schemes')}
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-sm font-semibold text-white">
                    <Clock className="h-4 w-4 text-secondary-bright"/>
                    {t('landing.heroChips.setup')}
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-sm font-semibold text-white">
                    <CheckCircle2 className="h-4 w-4 text-secondary-bright"/>
                    {t('landing.trust.free')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 border-t border-white/15 pt-8 animate-fade-in animate-delay-300">
            {stats.map((stat) => {
            const Icon = stat.icon;
            return (<div key={stat.labelKey} className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 shrink-0">
                    <Icon className="h-5 w-5 text-secondary-bright"/>
                  </div>
                  <div>
                    <p className="font-display text-xl font-extrabold text-white leading-none">
                      {stat.value}
                    </p>
                    <p className="text-xs text-white/70 mt-1">{t(stat.labelKey)}</p>
                  </div>
                </div>);
        })}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-muted/60">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-destructive font-bold text-sm uppercase tracking-wider mb-3">
              <FileX className="h-4 w-4"/>
              {t('problem.label')}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              {t('problem.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('problem.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {problems.map((problem) => {
            const Icon = problem.icon;
            return (<Card key={problem.titleKey} className="border-border bg-card hover:border-destructive/30 hover-lift">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive mb-4">
                      <Icon className="h-6 w-6"/>
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">
                      {t(problem.titleKey)}
                    </h3>
                    <p className="text-muted-foreground">{t(problem.descKey)}</p>
                  </CardContent>
                </Card>);
        })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-3">
              <BadgeCheck className="h-4 w-4"/>
              {t('features.label')}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              {t('features.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('features.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
            const Icon = feature.icon;
            return (<Card key={feature.titleKey} className="bg-card border-border hover:shadow-md transition-shadow animate-fade-in">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white mb-4">
                      <Icon className="h-6 w-6"/>
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{t(feature.descKey)}</p>
                  </CardContent>
                </Card>);
        })}
          </div>
        </div>
      </section>

      {/* What We Ask Section */}
      <section className="py-20 bg-muted/60">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-3">
              <ClipboardList className="h-4 w-4"/>
              {t('landing.details.label')}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              {t('landing.details.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('landing.details.subtitle')}
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary text-white font-semibold text-sm">
                <GraduationCap className="h-4 w-4"/>
                {t('auth.roles.student')}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm">
                <Briefcase className="h-4 w-4"/>
                {t('auth.roles.farmer')}
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {detailFields.map((field) => {
            const Icon = field.icon;
            return (<div key={field.labelKey} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover-lift">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5"/>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-foreground">{t(field.labelKey)}</p>
                    <p className="text-xs text-muted-foreground leading-snug">{t(field.descKey)}</p>
                  </div>
                </div>);
        })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-3">
              <ClipboardList className="h-4 w-4"/>
              {t('howItWorks.label')}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              {t('howItWorks.title')}
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {steps.map((item) => {
            const Icon = item.icon;
            return (<div key={item.step} className="text-center animate-fade-in">
                  <div className="relative inline-block mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white mx-auto shadow-md">
                      <Icon className="h-7 w-7"/>
                    </div>
                    <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-extrabold text-sm border-2 border-background">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{t(item.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(item.descKey)}</p>
                </div>);
        })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/60">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-3">
              <Quote className="h-4 w-4"/>
              {t('testimonials.label')}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('testimonials.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.quoteKey} className="bg-card border-border hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (<Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500"/>))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    "{t(testimonial.quoteKey)}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-full font-display font-bold ${testimonial.avatarClass}`}>
                      {testimonial.initial}
                    </div>
                    <div>
                      <p className="font-display font-bold text-foreground">{t(testimonial.nameKey)}</p>
                      <p className="text-xs text-muted-foreground">{t(testimonial.roleKey)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden border-0 bg-primary relative">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -bottom-32 -right-16 h-72 w-72 rounded-full border-[24px] border-white/[0.06]"/>
              <div className="absolute -top-16 left-1/4 h-2.5 w-2.5 rounded-full bg-secondary"/>
              <div className="absolute top-10 left-1/3 h-2 w-2 rounded-full bg-white/40"/>
            </div>
            <CardContent className="p-10 md:p-14 text-center relative">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground mb-6">
                <CheckCircle2 className="h-8 w-8"/>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4">
                {t('cta.title')}
              </h2>
              <p className="text-white/85 text-lg max-w-xl mx-auto mb-8">
                {t('cta.subtitle')}
              </p>
              <Link to="/profile">
                <Button variant="secondary" size="lg" className="gap-2 px-8 font-bold hover-lift">
                  {t('cta.button')}
                  <ArrowRight className="h-5 w-5"/>
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>);
}
