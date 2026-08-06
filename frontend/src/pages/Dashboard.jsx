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
            link: '/dashboard/schemes',
            color: 'text-success bg-success/10 border-success/20'
        },
        {
            title: t('dashboard.conditionalShort'),
            value: conditionalCount,
            icon: AlertTriangle,
            link: '/dashboard/schemes',
            color: 'text-warning bg-warning/10 border-warning/20'
        },
        {
            title: t('dashboard.pendingActions'),
            value: 0,
            icon: ClipboardList,
            link: '/dashboard/action-plan',
            color: 'text-primary bg-primary/10 border-primary/20'
        },
        {
            title: t('dashboard.remindersShort'),
            value: 0,
            icon: Bell,
            link: '/dashboard/reminders',
            color: 'text-secondary-bright bg-secondary/10 border-secondary/20'
        },
    ];

    const RoleIcon = userRole === 'student' ? GraduationCap : Wheat;

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl font-sans">
                {/* Solid Modern Welcome Banner (No Gradients) */}
                <div className="mb-8 rounded-3xl bg-primary text-primary-foreground p-6 md:p-8 border-2 border-primary/20 shadow-md">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 border-2 border-white/20 shrink-0">
                                <RoleIcon className="h-7 w-7 text-secondary" />
                            </div>
                            <div>
                                <h1 className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                                    Welcome back, {user?.name?.split(' ')[0]}!
                                </h1>
                                <p className="text-white/85 text-sm mt-1 font-medium">
                                    {userRole === 'student'
                                        ? t('dashboard.welcomeSubtitleStudent')
                                        : t('dashboard.welcomeSubtitleFarmer')}
                                </p>
                            </div>
                        </div>
                        <Link to="/dashboard/schemes" className="shrink-0">
                            <Button variant="secondary" className="gap-2 font-bold px-5 h-11 rounded-xl shadow-sm">
                                <Sparkles className="h-4 w-4" />
                                {t('dashboard.viewSchemes')}
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {quickStats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <Link key={stat.title} to={stat.link}>
                                <Card className="border-2 border-border shadow-card hover:border-primary/50 transition-colors cursor-pointer rounded-2xl bg-card">
                                    <CardContent className="p-5">
                                        <div className="flex items-center gap-3.5">
                                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${stat.color} shrink-0`}>
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="font-display text-2xl font-extrabold text-foreground">{stat.value}</p>
                                                <p className="text-xs font-semibold text-muted-foreground">{stat.title}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>

                {/* Profile Completion & Schemes Overview */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Profile Completion Card */}
                    <Card className="border-2 border-border shadow-card rounded-3xl bg-card">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2.5 text-lg font-bold">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                                    <User className="h-5 w-5" />
                                </span>
                                {t('dashboard.completeProfileTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                                {t('dashboard.completeProfileDesc')}
                            </p>
                            <div className="space-y-1.5">
                                <div className="flex justify-between text-xs font-bold text-foreground">
                                    <span>Profile Strength</span>
                                    <span className="text-primary">{completionPercent}%</span>
                                </div>
                                <Progress value={completionPercent} className="h-2.5 rounded-full" />
                            </div>
                            <Link to="/dashboard/profile" className="block pt-1">
                                <Button className="w-full h-10 rounded-xl gap-2 font-bold bg-primary text-primary-foreground hover:bg-primary/90">
                                    {t('dashboard.completeProfileTitle')}
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Schemes Overview Card */}
                    <Card className="border-2 border-border shadow-card rounded-3xl bg-card">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2.5 text-lg font-bold">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                                    <FileText className="h-5 w-5" />
                                </span>
                                {userRole === 'student' ? t('dashboard.studentSchemes') : t('dashboard.farmerSchemes')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                                {t('dashboard.schemesFound').replace('{count}', String(schemes.length))}
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-success/10 border border-success/20 text-success text-xs font-bold">
                                    <div className="h-2 w-2 rounded-full bg-success" />
                                    <span>{eligibleCount} {t('schemes.eligible')}</span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-warning/10 border border-warning/20 text-warning-foreground text-xs font-bold">
                                    <div className="h-2 w-2 rounded-full bg-warning" />
                                    <span>{conditionalCount} {t('schemes.conditional')}</span>
                                </div>
                            </div>
                            <Link to="/dashboard/schemes" className="block pt-1">
                                <Button variant="outline" className="w-full h-10 rounded-xl gap-2 font-bold border-2">
                                    {t('dashboard.viewAllSchemes')}
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                {/* Top Recommended Schemes Preview */}
                <Card className="border-2 border-border shadow-card rounded-3xl bg-card">
                    <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg font-bold">{t('dashboard.topRecommended')}</CardTitle>
                            <Link to="/dashboard/schemes">
                                <Button variant="ghost" size="sm" className="gap-1 text-xs font-bold text-primary">
                                    {t('dashboard.viewAll')}
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {schemes.slice(0, 3).map((scheme) => (
                                <div key={scheme.id || scheme._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/40 border-2 border-border rounded-2xl gap-3">
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-foreground text-sm truncate">{tr(scheme.name)}</p>
                                        <p className="text-xs text-muted-foreground mt-0.5 truncate font-medium">{tr(scheme.benefits)}</p>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className={`text-xs px-3 py-1 rounded-full border-2 font-bold ${scheme.status === 'eligible'
                                            ? 'bg-success/10 text-success border-success/30'
                                            : 'bg-warning/10 text-warning-foreground border-warning/30'}`}>
                                            {scheme.status === 'eligible' ? t('schemes.eligible') : t('schemes.conditional')}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
