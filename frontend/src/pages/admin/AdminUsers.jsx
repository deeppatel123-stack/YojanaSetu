import { useState, useEffect, useCallback } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, GraduationCap, Wheat, ShieldCheck, Trash2, Search, Mail, AlertCircle, Loader2 } from 'lucide-react';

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

    const roleIcon = (role) => role === 'student' ? (
        <GraduationCap className="h-4 w-4 text-primary"/>
    ) : role === 'farmer' ? (
        <Wheat className="h-4 w-4 text-warning"/>
    ) : (
        <ShieldCheck className="h-4 w-4 text-success"/>
    );

    return (
        <AdminLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-6xl">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Users className="h-6 w-6 text-primary"/>
                            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{t('admin.users')}</h1>
                        </div>
                        <p className="text-muted-foreground">{t('admin.usersDesc')}</p>
                    </div>
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        <Input type="search" placeholder={t('admin.searchUsers')} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9"/>
                    </div>
                </div>

                {error && (
                    <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm mb-4">
                        <AlertCircle className="h-4 w-4 shrink-0"/>
                        {error}
                    </div>
                )}

                <Card className="shadow-card">
                    <CardContent className="p-0">
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-border bg-muted/50">
                                            <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.users.name')}</th>
                                            <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.users.email')}</th>
                                            <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.users.role')}</th>
                                            <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.users.profile')}</th>
                                            <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.users.joined')}</th>
                                            <th className="text-right font-medium text-muted-foreground px-4 py-3">{t('admin.users.actions')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filtered.map((u) => (
                                            <tr key={u.id || u.email} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                                                <td className="px-4 py-3 font-medium text-foreground">{u.name}</td>
                                                <td className="px-4 py-3 text-muted-foreground flex items-center gap-1.5">
                                                    <Mail className="h-3.5 w-3.5"/>
                                                    {u.email}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="flex items-center gap-1.5 capitalize text-foreground">
                                                        {roleIcon(u.role)}
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {u.hasProfile ? (<Badge variant="success">{t('admin.users.complete')}</Badge>) : (<Badge variant="secondary">{t('admin.users.incomplete')}</Badge>)}
                                                </td>
                                                <td className="px-4 py-3 text-muted-foreground">
                                                    {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5" onClick={() => handleDelete(u.id || u.email)}>
                                                        <Trash2 className="h-4 w-4"/>
                                                        {t('admin.users.delete')}
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                        {filtered.length === 0 && (
                                            <tr>
                                                <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">{t('admin.users.empty')}</td>
                                            </tr>
                                        )}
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