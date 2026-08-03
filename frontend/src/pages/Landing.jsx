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
    Landmark,
    ChevronRight,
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
    const previewSchemes = [
        { name: 'PM-KISAN Samman Nidhi', status: 'Eligible', statusClass: 'bg-success/10 text-success border-success/30' },
        { name: 'Post-Matric Scholarship', status: 'Eligible', statusClass: 'bg-success/10 text-success border-success/30' },
        { name: 'Agri Infrastructure Fund', status: 'Conditional', statusClass: 'bg-secondary/15 text-warning border-warning/40' },
    ];
    return (<div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        {/* Flat geometric decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full border-[28px] border-white/[0.06]"/>
          <div className="absolute -top-10 right-40 h-48 w-48 rounded-full bg-secondary/[0.12]"/>
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full border-[22px] border-white/[0.05]"/>
          <div className="absolute bottom-8 left-1/4 h-3 w-3 rounded-full bg-secondary"/>
          <div className="absolute bottom-20 left-1/3 h-2 w-2 rounded-full bg-white/40"/>
          <div className="absolute top-24 left-[55%] h-2 w-2 rounded-full bg-white/40"/>
        </div>

        <div className="container relative mx-auto px-4 py-16 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: copy */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full mb-6 font-semibold text-sm">
                <BadgeCheck className="h-4 w-4"/>
                {t('landing.badge')}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
                {t('landing.hero.title1')}
                <span className="block mt-2 text-secondary">{t('landing.hero.title2')}</span>
              </h1>

              <p className="text-lg md:text-xl text-white/85 mb-9 max-w-xl leading-relaxed">
                {t('landing.hero.subtitle')}
                <span className="font-bold text-white"> {t('landing.hero.schemes')} </span>
                {t('landing.hero.subtitleEnd')}
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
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
                  <CheckCircle2 className="h-5 w-5 text-secondary"/>
                  <span className="text-sm font-medium">{t('landing.trust.free')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-secondary"/>
                  <span className="text-sm font-medium">{t('landing.trust.noReg')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-secondary"/>
                  <span className="text-sm font-medium">{t('landing.trust.instant')}</span>
                </div>
              </div>
            </div>

            {/* Right: app preview mockup */}
            <div className="hidden lg:block animate-fade-in animate-delay-200 relative">
              <div className="absolute -inset-6 bg-white/[0.04] rounded-3xl border border-white/10"/>
              <div className="relative bg-card rounded-2xl border border-border shadow-elevated p-6 md:p-7">
                {/* Preview header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                      <Landmark className="h-5 w-5 text-white"/>
                    </div>
                    <div>
                      <p className="font-display font-bold text-foreground leading-none">YojanaSetu</p>
                      <p className="text-xs text-muted-foreground mt-1">Eligibility Check</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-success/10 text-success px-3 py-1.5 rounded-full border border-success/30">
                    <CheckCircle2 className="h-3.5 w-3.5"/>
                    Results ready
                  </span>
                </div>

                {/* Match score */}
                <div className="rounded-xl bg-background border border-border p-5 mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground font-medium">Overall match</span>
                    <span className="font-display font-extrabold text-2xl text-primary">92%</span>
                  </div>
                  <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary rounded-full" style={{ width: '92%' }}/>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
                    <BadgeCheck className="h-3.5 w-3.5 text-success"/>
                    {t('stats.schemes')} matched from your profile
                  </p>
                </div>

                {/* Scheme rows */}
                <div className="space-y-2.5 mb-6">
                  {previewSchemes.map((scheme) => (
                    <div key={scheme.name} className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
                      <span className="text-sm font-semibold text-foreground">{scheme.name}</span>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${scheme.statusClass}`}>
                        {scheme.status}
                      </span>
                    </div>
                  ))}
                </div>

                <Button className="w-full gap-2 font-bold">
                  {t('cta.button')}
                  <ChevronRight className="h-4 w-4"/>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-14 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat) => {
            const Icon = stat.icon;
            return (<Card key={stat.labelKey} className="bg-card border-border hover:shadow-md transition-shadow animate-fade-in">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                      <Icon className="h-5 w-5"/>
                    </div>
                    <div>
                      <p className="font-display text-2xl md:text-3xl font-extrabold text-foreground">
                        {stat.value}
                      </p>
                      <p className="text-sm text-muted-foreground">{t(stat.labelKey)}</p>
                    </div>
                  </CardContent>
                </Card>);
        })}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-muted/40">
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
            {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (<Card key={feature.titleKey} className="bg-card border-border hover:shadow-md transition-shadow animate-fade-in animate-delay-100">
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

      {/* How It Works */}
      <section className="py-20 bg-muted/40">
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
