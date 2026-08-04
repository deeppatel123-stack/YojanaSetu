import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSchemes } from '@/contexts/SchemeContext';
import { useProfile } from '@/contexts/ProfileContext';
import { FileText, ClipboardList, Bell, CheckCircle2, AlertTriangle, ArrowRight, GraduationCap, Wheat, User, Sparkles } from 'lucide-react';
export default function Dashboard() {
    const { user } = useAuth();
    const { t, tr } = useLanguage();
    const { getSchemesByRole } = useSchemes();
    const { isProfileComplete } = useProfile();
    const userRole = user?.role || 'student';
    const schemes = getSchemesByRole(userRole);
    const eligibleCount = schemes.filter(s => s.status === 'eligible').length;
    const conditionalCount = schemes.filter(s => s.status === 'conditional').length;
    const completionPercent = isProfileComplete ? 100 : 30;
    const quickStats = [
        {
            title: t('dashboard.eligibleSchemes'),
            value: eligibleCount,
            icon: CheckCircle2,
            link: '/dashboard/schemes'
        },
        {
            title: t('dashboard.conditionalShort'),
            value: conditionalCount,
            icon: AlertTriangle,
            link: '/dashboard/schemes'
        },
        {
            title: t('dashboard.pendingActions'),
            value: 0,
            icon: ClipboardList,
            link: '/dashboard/action-plan'
        },
        {
            title: t('dashboard.remindersShort'),
            value: 0,
            icon: Bell,
            link: '/dashboard/reminders'
        },
    ];
    const RoleIcon = userRole === 'student' ? GraduationCap : Wheat;
    return (<DashboardLayout>
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Welcome Banner */}
        <div className="relative mb-8 rounded-2xl bg-primary overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 -right-16 h-64 w-64 rounded-full border-[20px] border-white/[0.06]"/>
            <div className="absolute bottom-6 right-32 h-2 w-2 rounded-full bg-secondary"/>
            <div className="absolute top-8 right-1/4 h-1.5 w-1.5 rounded-full bg-white/40"/>
          </div>
          <div className="relative flex flex-col md:flex-row md:items-center gap-5 p-6 md:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 border border-white/15 shrink-0">
              <RoleIcon className="h-7 w-7 text-secondary"/>
            </div>
            <div className="flex-1">
              <h1 className="font-display text-2xl md:text-3xl font-extrabold text-white">
                Welcome, {user?.name?.split(' ')[0]}!
              </h1>
              <p className="text-white/85 mt-1">
                {userRole === 'student'
            ? t('dashboard.welcomeSubtitleStudent')
            : t('dashboard.welcomeSubtitleFarmer')}
              </p>
            </div>
            <Link to="/dashboard/schemes" className="shrink-0">
              <Button variant="secondary" className="gap-2 font-bold hover-lift">
                <Sparkles className="h-4 w-4"/>
                {t('dashboard.viewSchemes')}
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (<Link key={stat.title} to={stat.link}>
                <Card className="hover:shadow-md hover-lift transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                        <Icon className="h-5 w-5"/>
                      </div>
                      <div>
                        <p className="font-display text-2xl font-extrabold text-foreground">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.title}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>);
        })}
        </div>

        {/* Profile Completion & Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Profile Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <User className="h-5 w-5"/>
                </span>
                {t('dashboard.completeProfileTitle')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {t('dashboard.completeProfileDesc')}
              </p>
              <Progress value={completionPercent} className="mb-4"/>
              <p className="text-xs text-muted-foreground mb-4">{t('dashboard.percentComplete').replace('{percent}', String(completionPercent))}</p>
              <Link to="/dashboard/profile">
                <Button className="w-full gap-2">
                  {t('dashboard.completeProfileTitle')}
                  <ArrowRight className="h-4 w-4"/>
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Schemes Overview */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FileText className="h-5 w-5"/>
                </span>
                {userRole === 'student' ? t('dashboard.studentSchemes') : t('dashboard.farmerSchemes')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {t('dashboard.schemesFound').replace('{count}', String(schemes.length))}
              </p>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-success"/>
                  <span className="text-sm">{eligibleCount} {t('schemes.eligible')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-warning"/>
                  <span className="text-sm">{conditionalCount} {t('schemes.conditional')}</span>
                </div>
              </div>
              <Link to="/dashboard/schemes">
                <Button variant="outline" className="w-full gap-2">
                  {t('dashboard.viewAllSchemes')}
                  <ArrowRight className="h-4 w-4"/>
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Top Schemes Preview */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{t('dashboard.topRecommended')}</CardTitle>
              <Link to="/dashboard/schemes">
                <Button variant="ghost" size="sm" className="gap-1">
                  {t('dashboard.viewAll')}
                  <ArrowRight className="h-4 w-4"/>
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {schemes.slice(0, 3).map((scheme) => (<div key={scheme.id} className="flex items-center justify-between p-3 bg-muted/50 border border-border/60 rounded-xl">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{tr(scheme.name)}</p>
                    <p className="text-sm text-muted-foreground truncate">{tr(scheme.benefits)}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${scheme.status === 'eligible'
                ? 'bg-success/10 text-success border-success/30'
                : 'bg-warning/10 text-warning border-warning/40'}`}>
                      {scheme.status === 'eligible' ? t('schemes.eligible') : t('schemes.conditional')}
                    </span>
                  </div>
                </div>))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>);
}
