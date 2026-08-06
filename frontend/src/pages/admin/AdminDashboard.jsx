import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSchemes } from '@/contexts/SchemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, FileText, GraduationCap, Wheat, ShieldCheck, ArrowRight, Loader2, TrendingUp, Shield } from 'lucide-react';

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
        { label: t('admin.stats.totalUsers'), value: users.length, icon: Users, to: '/admin/users', color: 'bg-teal-50 text-[#0F6B73] border-teal-200' },
        { label: t('admin.stats.totalSchemes'), value: schemes.length, icon: FileText, to: '/admin/schemes', color: 'bg-amber-50 text-amber-900 border-amber-200' },
        { label: t('admin.stats.studentSchemes'), value: studentSchemes.length, icon: GraduationCap, to: '/admin/schemes', color: 'bg-indigo-50 text-indigo-900 border-indigo-200' },
        { label: t('admin.stats.farmerSchemes'), value: farmerSchemes.length, icon: Wheat, to: '/admin/schemes', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
    ];

    return (
        <AdminLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl font-sans text-foreground">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-[#083337] text-white">
                                <ShieldCheck className="h-3.5 w-3.5 text-[#F5A623]" />
                                Administrative Governance Dashboard
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Platform Overview & Analytics
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            Monitor student & farmer registration metrics, scheme distribution, and system audit logs.
                        </p>
                    </div>

                    <Link to="/admin/schemes">
                        <Button className="h-10 px-5 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs gap-2 shrink-0">
                            <FileText className="h-4 w-4" />
                            Manage Schemes
                        </Button>
                    </Link>
                </div>

                {/* STAT CARDS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <Link key={stat.label} to={stat.to} className="block group">
                                <Card className="bg-white border border-border/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between">
                                    <CardContent className="p-0 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="h-11 w-11 rounded-xl bg-[#0F6B73]/10 text-[#0F6B73] flex items-center justify-center">
                                                <Icon className="h-5.5 w-5.5" />
                                            </div>
                                            <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${stat.color}`}>
                                                Official Metric
                                            </span>
                                        </div>

                                        <div>
                                            <p className="font-display text-3xl font-black text-foreground">
                                                {loading && stat.label === t('admin.stats.totalUsers') ? '...' : stat.value}
                                            </p>
                                            <p className="text-xs font-bold text-muted-foreground mt-0.5">{stat.label}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>

                {/* TWO COLUMN GRID */}
                <div className="grid lg:grid-cols-12 gap-8">
                    
                    {/* LEFT COLUMN: Recent Schemes Table (~65%) */}
                    <div className="lg:col-span-8">
                        <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs">
                            <CardHeader className="p-0 pb-4 border-b border-border/70 flex flex-row items-center justify-between">
                                <CardTitle className="font-display text-lg font-black text-foreground">
                                    Active Scheme Catalog
                                </CardTitle>
                                <Link to="/admin/schemes">
                                    <Button variant="outline" size="sm" className="h-8 text-xs font-bold border-border rounded-xl gap-1">
                                        View All
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Button>
                                </Link>
                            </CardHeader>

                            <CardContent className="p-0 pt-4 space-y-3">
                                {recentSchemes.map((scheme) => (
                                    <div key={scheme.id || scheme._id} className="p-3.5 rounded-xl border border-border/80 bg-[#FAFBFC] hover:bg-white transition-all flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className={`p-2 rounded-lg font-bold text-xs shrink-0 ${scheme.targetGroup === 'student' ? 'bg-teal-50 text-[#0F6B73]' : 'bg-amber-50 text-amber-900'}`}>
                                                {scheme.targetGroup === 'student' ? <GraduationCap className="h-4 w-4" /> : <Wheat className="h-4 w-4" />}
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-display font-bold text-xs text-foreground truncate">{tr(scheme.name)}</h4>
                                                <p className="text-[11px] text-muted-foreground font-medium">{tr(scheme.category)} • {scheme.benefitAmount}</p>
                                            </div>
                                        </div>

                                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border shrink-0 ${scheme.targetGroup === 'student' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                            For {scheme.targetGroup}s
                                        </span>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* RIGHT COLUMN: User Audience Ratio (~35%) */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
                            <CardHeader className="p-0 pb-2">
                                <CardTitle className="font-display text-base font-extrabold text-foreground">
                                    Audience Distribution
                                </CardTitle>
                            </CardHeader>

                            <div className="space-y-3">
                                <div className="p-3.5 rounded-xl bg-[#FAFBFC] border border-border/80 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-[#0F6B73] text-white">
                                            <GraduationCap className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h5 className="font-display font-bold text-xs text-foreground">Students</h5>
                                            <p className="text-[11px] text-muted-foreground font-medium">Registered Scholars</p>
                                        </div>
                                    </div>
                                    <span className="font-display font-black text-lg text-[#0F6B73]">{students.length}</span>
                                </div>

                                <div className="p-3.5 rounded-xl bg-[#FAFBFC] border border-border/80 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-[#F5A623] text-slate-950">
                                            <Wheat className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h5 className="font-display font-bold text-xs text-foreground">Farmers</h5>
                                            <p className="text-[11px] text-muted-foreground font-medium">Registered Agriculturalists</p>
                                        </div>
                                    </div>
                                    <span className="font-display font-black text-lg text-amber-900">{farmers.length}</span>
                                </div>

                                <div className="p-3.5 rounded-xl bg-[#FAFBFC] border border-border/80 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-[#083337] text-white">
                                            <ShieldCheck className="h-4 w-4 text-[#F5A623]" />
                                        </div>
                                        <div>
                                            <h5 className="font-display font-bold text-xs text-foreground">Officers</h5>
                                            <p className="text-[11px] text-muted-foreground font-medium">Admin Officers</p>
                                        </div>
                                    </div>
                                    <span className="font-display font-black text-lg text-[#083337]">{admins.length}</span>
                                </div>
                            </div>
                        </Card>
                    </div>

                </div>

            </div>
        </AdminLayout>
    );
}