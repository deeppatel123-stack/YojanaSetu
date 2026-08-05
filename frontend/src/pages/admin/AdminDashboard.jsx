import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSchemes } from '@/contexts/SchemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, FileText, GraduationCap, Wheat, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';

export default function AdminDashboard() {
    const { schemes } = useSchemes();
    const { listUsers } = useAuth();
    const { t, tr } = useLanguage();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await listUsers();
                setUsers(Array.isArray(data) ? data : []);
            } catch {
                setUsers([]);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, [listUsers]);

    const students = users.filter(u => u.role === 'student');
    const farmers = users.filter(u => u.role === 'farmer');
    const admins = users.filter(u => u.role === 'admin');
    const studentSchemes = schemes.filter(s => s.targetGroup === 'student');
    const farmerSchemes = schemes.filter(s => s.targetGroup === 'farmer');
    const recentSchemes = schemes.slice(0, 5);

    const stats = [
        { label: t('admin.stats.totalUsers'), value: users.length, icon: Users, to: '/admin/users' },
        { label: t('admin.stats.totalSchemes'), value: schemes.length, icon: FileText, to: '/admin/schemes' },
        { label: t('admin.stats.studentSchemes'), value: studentSchemes.length, icon: GraduationCap, to: '/admin/schemes' },
        { label: t('admin.stats.farmerSchemes'), value: farmerSchemes.length, icon: Wheat, to: '/admin/schemes' },
    ];

    return (
        <AdminLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-6xl">
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="h-6 w-6 text-primary"/>
                        <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{t('admin.overview')}</h1>
                    </div>
                    <p className="text-muted-foreground">{t('admin.overviewDesc')}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <Link key={stat.label} to={stat.to} className="group">
                                <Card className="shadow-card hover:shadow-elevated transition-all hover-lift">
                                    <CardContent className="p-5 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                                            <p className="font-display text-3xl font-bold text-foreground">
                                                {loading && stat.label === t('admin.stats.totalUsers') ? '...' : stat.value}
                                            </p>
                                        </div>
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                            <Icon className="h-5 w-5 text-primary group-hover:text-primary-foreground"/>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="shadow-card lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <CardTitle className="font-display text-lg">{t('admin.recentSchemes')}</CardTitle>
                            <Link to="/admin/schemes">
                                <Button variant="outline" size="sm" className="gap-1.5">
                                    {t('admin.viewAll')}
                                    <ArrowRight className="h-4 w-4"/>
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {recentSchemes.map((scheme) => (
                                <div key={scheme.id || scheme._id} className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <Badge variant="category" className="shrink-0">{tr(scheme.category)}</Badge>
                                        <span className="font-medium text-foreground truncate">{tr(scheme.name)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        {scheme.targetGroup === 'student' ? (<GraduationCap className="h-4 w-4 text-primary"/>) : (<Wheat className="h-4 w-4 text-warning"/>)}
                                        <Badge variant={scheme.status === 'eligible' ? 'success' : scheme.status === 'conditional' ? 'warning' : 'destructive'}>
                                            {t(scheme.status === 'eligible' ? 'schemes.eligible' : scheme.status === 'conditional' ? 'schemes.conditional' : 'schemes.notEligible')}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="shadow-card">
                        <CardHeader className="pb-4">
                            <CardTitle className="font-display text-lg">{t('admin.roleDistribution')}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                                <span className="flex items-center gap-2 text-sm font-medium">
                                    <GraduationCap className="h-4 w-4 text-primary"/>
                                    {t('admin.roles.students')}
                                </span>
                                <Badge variant="secondary">{loading ? '...' : students.length}</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                                <span className="flex items-center gap-2 text-sm font-medium">
                                    <Wheat className="h-4 w-4 text-warning"/>
                                    {t('admin.roles.farmers')}
                                </span>
                                <Badge variant="secondary">{loading ? '...' : farmers.length}</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                                <span className="flex items-center gap-2 text-sm font-medium">
                                    <ShieldCheck className="h-4 w-4 text-success"/>
                                    {t('admin.roles.admins')}
                                </span>
                                <Badge variant="secondary">{loading ? '...' : admins.length}</Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}