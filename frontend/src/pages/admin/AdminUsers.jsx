import { useState, useEffect, useCallback } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, GraduationCap, Wheat, ShieldCheck, Trash2, Search, Mail, AlertCircle, Loader2, Shield } from 'lucide-react';

export default function AdminUsers() {
    const { listUsers, deleteUser } = useAuth();
    const { t } = useLanguage();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [error, setError] = useState('');

    const refresh = useCallback(async () => {
        setLoading(true);
        try {
            const data = await listUsers();
            setUsers(Array.isArray(data) ? data : []);
        } catch {
            setUsers([]);
        } finally {
            setLoading(false);
        }
    }, [listUsers]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    const handleDelete = async (idOrEmail) => {
        setError('');
        const result = await deleteUser(idOrEmail);
        if (!result.success) {
            setError(result.error || 'Failed to delete user');
        } else {
            await refresh();
        }
    };

    const filtered = users.filter(u => 
        (u.name && u.name.toLowerCase().includes(search.toLowerCase())) || 
        (u.email && u.email.toLowerCase().includes(search.toLowerCase()))
    );

    const roleBadge = (role) => {
        if (role === 'student') {
            return (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Student
                </span>
            );
        }
        if (role === 'farmer') {
            return (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
                    <Wheat className="h-3.5 w-3.5 text-[#F5A623]" />
                    Farmer
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-[#083337] text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F5A623]" />
                Admin Officer
            </span>
        );
    };

    return (
        <AdminLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl font-sans text-foreground">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                <Users className="h-3.5 w-3.5" />
                                User Audit Directory
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            User Management
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            View registered Students, Farmers, and Admin Officers across the platform.
                        </p>
                    </div>

                    {/* SEARCH INPUT */}
                    <div className="relative w-full sm:w-80 shrink-0">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0F6B73]" />
                        <Input 
                            type="search" 
                            placeholder={t('admin.searchUsers')} 
                            value={search} 
                            onChange={(e) => setSearch(e.target.value)} 
                            className="pl-10 h-10 border-border bg-white text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                        />
                    </div>
                </div>

                {error && (
                    <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-xl text-xs font-bold border border-destructive/20 mb-6">
                        <AlertCircle className="h-4 w-4 shrink-0"/>
                        {error}
                    </div>
                )}

                {/* USER TABLE */}
                <Card className="bg-white border border-border/80 rounded-2xl shadow-xs overflow-hidden">
                    <CardContent className="p-0">
                        {loading ? (
                            <div className="flex items-center justify-center py-16">
                                <Loader2 className="h-8 w-8 animate-spin text-[#0F6B73]" />
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-xs text-left">
                                    <thead>
                                        <tr className="border-b border-border/80 bg-[#FAFBFC] text-muted-foreground font-bold uppercase tracking-wider">
                                            <th className="px-5 py-3.5">{t('admin.users.name')}</th>
                                            <th className="px-5 py-3.5">{t('admin.users.email')}</th>
                                            <th className="px-5 py-3.5">{t('admin.users.role')}</th>
                                            <th className="px-5 py-3.5">{t('admin.users.profile')}</th>
                                            <th className="px-5 py-3.5">{t('admin.users.joined')}</th>
                                            <th className="px-5 py-3.5 text-right">{t('admin.users.actions')}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/60">
                                        {filtered.map((user) => (
                                            <tr key={user._id || user.id || user.email} className="hover:bg-[#FAFBFC] transition-colors">
                                                <td className="px-5 py-4 font-display font-bold text-foreground">
                                                    {user.name || 'Unnamed User'}
                                                </td>
                                                <td className="px-5 py-4 text-muted-foreground font-medium">
                                                    {user.email}
                                                </td>
                                                <td className="px-5 py-4">
                                                    {roleBadge(user.role)}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${user.profileComplete ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                                        {user.profileComplete ? 'Complete' : 'Basic'}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 text-muted-foreground font-medium">
                                                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                                                </td>
                                                <td className="px-5 py-4 text-right">
                                                    {user.role !== 'admin' && (
                                                        <Button 
                                                            variant="ghost" 
                                                            size="sm" 
                                                            onClick={() => handleDelete(user._id || user.id || user.email)} 
                                                            className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10 rounded-xl"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>

            </div>
        </AdminLayout>
    );
}