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
        let isMounted = true;
        const fetchUsers = async () => {
            try {
                const data = await listUsers();
                if (isMounted) {
                    setUsers(Array.isArray(data) ? data : []);
                }
            } catch {
                if (isMounted) {
                    setUsers([]);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };
        fetchUsers();
        return () => { isMounted = false; };
    }, []);

    const students = users.filter(u => u.role === 'student');
    const farmers = users.filter(u => u.role === 'farmer');
    const admins = users.filter(u => u.role === 'admin');
    const studentSchemes = schemes.filter(s => s.targetGroup === 'student');
    const farmerSchemes = schemes.filter(s => s.targetGroup === 'farmer');
    const recentSchemes = schemes.slice(0, 5);

    const stats = [
        { label: t('admin.stats.totalUsers') || 'Registered Citizens', value: users.length, icon: Users, to: '/admin/users', color: 'bg-teal-50 text-[#0F6B73] border-teal-200' },
        { label: t('admin.stats.totalSchemes') || 'Active Schemes', value: schemes.length, icon: FileText, to: '/admin/schemes', color: 'bg-amber-50 text-amber-900 border-amber-200' },
        { label: t('admin.stats.studentSchemes') || 'Student Scholarships', value: studentSchemes.length, icon: GraduationCap, to: '/admin/schemes', color: 'bg-indigo-50 text-indigo-900 border-indigo-200' },
        { label: t('admin.stats.farmerSchemes') || 'Farmer Subsidies', value: farmerSchemes.length, icon: Wheat, to: '/admin/schemes', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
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
                                                {loading ? '...' : stat.value}
                                            </p>
                                            <p className="text-xs font-bold text-muted-foreground mt-0.5">{stat.label}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>

                {/* SECTIONS GRID */}
                <div className="grid lg:grid-cols-12 gap-8">
                    {/* SCHEMES OVERVIEW TABLE */}
                    <div className="lg:col-span-8">
                        <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
                            <CardHeader className="p-0 pb-3 border-b border-border/70 flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="font-display text-lg font-black text-foreground">
                                        Recent Scheme Catalog
                                    </CardTitle>
                                    <p className="text-xs text-muted-foreground font-medium mt-0.5">
                                        Active welfare programs available for citizen matching
                                    </p>
                                </div>
                                <Link to="/admin/schemes" className="text-xs font-extrabold text-[#0F6B73] hover:underline flex items-center gap-1">
                                    View All ({schemes.length}) <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </CardHeader>

                            <div className="overflow-x-auto pt-2">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-border/70 text-[11px] font-extrabold text-muted-foreground uppercase">
                                            <th className="py-2.5 px-3">Scheme Title</th>
                                            <th className="py-2.5 px-3">Target Audience</th>
                                            <th className="py-2.5 px-3">Category</th>
                                            <th className="py-2.5 px-3 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/60 text-xs font-medium">
                                        {recentSchemes.map((scheme) => (
                                            <tr key={scheme.id} className="hover:bg-[#FAFBFC] transition-colors">
                                                <td className="py-3 px-3 font-bold text-foreground max-w-xs truncate">
                                                    {scheme.title}
                                                </td>
                                                <td className="py-3 px-3">
                                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${scheme.targetGroup === 'student' ? 'bg-teal-50 text-[#0F6B73] border-teal-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                                        {scheme.targetGroup === 'student' ? <GraduationCap className="h-3 w-3" /> : <Wheat className="h-3 w-3" />}
                                                        <span className="capitalize">{scheme.targetGroup}</span>
                                                    </span>
                                                </td>
                                                <td className="py-3 px-3 text-muted-foreground">
                                                    {scheme.category || 'General'}
                                                </td>
                                                <td className="py-3 px-3 text-right">
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                                                        Active
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </div>

                    {/* USER BREAKDOWN & QUICK ACTIONS */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
                            <CardHeader className="p-0 pb-3 border-b border-border/70">
                                <CardTitle className="font-display text-base font-extrabold text-foreground">
                                    Audience Breakdown
                                </CardTitle>
                            </CardHeader>

                            <div className="space-y-3 pt-1">
                                <div className="flex items-center justify-between p-3 bg-teal-50/70 border border-teal-200 rounded-xl">
                                    <div className="flex items-center gap-2.5">
                                        <GraduationCap className="h-4 w-4 text-[#0F6B73]" />
                                        <span className="text-xs font-bold text-teal-950">Student Users</span>
                                    </div>
                                    <span className="font-display text-sm font-black text-[#0F6B73]">{students.length}</span>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-amber-50/70 border border-amber-200 rounded-xl">
                                    <div className="flex items-center gap-2.5">
                                        <Wheat className="h-4 w-4 text-amber-900" />
                                        <span className="text-xs font-bold text-amber-950">Farmer Users</span>
                                    </div>
                                    <span className="font-display text-sm font-black text-amber-900">{farmers.length}</span>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-slate-100 border border-slate-200 rounded-xl">
                                    <div className="flex items-center gap-2.5">
                                        <ShieldCheck className="h-4 w-4 text-slate-700" />
                                        <span className="text-xs font-bold text-slate-900">Admin Officers</span>
                                    </div>
                                    <span className="font-display text-sm font-black text-slate-900">{admins.length}</span>
                                </div>
                            </div>

                            <Link to="/admin/users" className="block pt-2">
                                <Button variant="outline" className="w-full h-10 text-xs font-bold border-border rounded-xl gap-2 bg-white">
                                    <Users className="h-4 w-4 text-[#0F6B73]" />
                                    Manage User Accounts
                                </Button>
                            </Link>
                        </Card>
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
}