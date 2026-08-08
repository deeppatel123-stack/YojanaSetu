import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, Search, Trash2, GraduationCap, Wheat, ShieldCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminUsers() {
    const { listUsers, deleteUser } = useAuth();
    const { t } = useLanguage();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    const loadUserData = async () => {
        setLoading(true);
        try {
            const data = await listUsers();
            setUsers(Array.isArray(data) ? data : []);
        } catch {
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let mounted = true;
        const init = async () => {
            try {
                const data = await listUsers();
                if (mounted) {
                    setUsers(Array.isArray(data) ? data : []);
                }
            } catch {
                if (mounted) setUsers([]);
            } finally {
                if (mounted) setLoading(false);
            }
        };
        init();
        return () => { mounted = false; };
    }, []);

    const handleDelete = async (userObj) => {
        if (!window.confirm(`Are you sure you want to delete user ${userObj.name || userObj.email}?`)) {
            return;
        }

        setDeletingId(userObj.id || userObj._id);
        try {
            await deleteUser(userObj.id || userObj._id || userObj.email);
            setUsers(prev => prev.filter(u => (u.id || u._id) !== (userObj.id || userObj._id)));
        } catch (err) {
            console.error('Delete user error:', err);
        } finally {
            setDeletingId(null);
        }
    };

    const filteredUsers = users.filter(u => {
        const query = search.toLowerCase();
        const name = (u.name || '').toLowerCase();
        const email = (u.email || '').toLowerCase();
        const role = (u.role || '').toLowerCase();
        return name.includes(query) || email.includes(query) || role.includes(query);
    });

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
                            Registered Citizens & Officers
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            Manage student and farmer user accounts, verify profile completion, and perform user deletion.
                        </p>
                    </div>

                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by name, email, role..."
                            className="pl-9 h-10 border-border bg-white text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                        />
                    </div>
                </div>

                {/* USERS TABLE */}
                <Card className="bg-white border border-border/80 rounded-3xl p-6 shadow-xs space-y-4">
                    {loading ? (
                        <div className="flex items-center justify-center py-16">
                            <Loader2 className="h-8 w-8 animate-spin text-[#0F6B73]" />
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="text-center py-12 space-y-3">
                            <Users className="h-10 w-10 text-muted-foreground mx-auto opacity-50" />
                            <p className="text-sm font-extrabold text-foreground">No registered users found</p>
                            <p className="text-xs text-muted-foreground">Try adjusting your search filter.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-border/70 text-[11px] font-extrabold text-muted-foreground uppercase">
                                        <th className="py-3 px-4">User Name</th>
                                        <th className="py-3 px-4">Email Address</th>
                                        <th className="py-3 px-4">Role</th>
                                        <th className="py-3 px-4">Profile Status</th>
                                        <th className="py-3 px-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/60 text-xs font-medium">
                                    {filteredUsers.map((u) => {
                                        const userId = u.id || u._id || u.email;
                                        const isDeleting = deletingId === userId;
                                        const isStudent = u.role === 'student';
                                        const isAdmin = u.role === 'admin';

                                        return (
                                            <tr key={userId} className="hover:bg-[#FAFBFC] transition-colors">
                                                <td className="py-3.5 px-4 font-bold text-foreground">
                                                    {u.name || 'Citizen'}
                                                </td>
                                                <td className="py-3.5 px-4 text-muted-foreground">
                                                    {u.email}
                                                </td>
                                                <td className="py-3.5 px-4">
                                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${isAdmin ? 'bg-slate-900 text-white border-slate-900' : isStudent ? 'bg-teal-50 text-[#0F6B73] border-teal-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                                        {isAdmin ? <ShieldCheck className="h-3 w-3" /> : isStudent ? <GraduationCap className="h-3 w-3" /> : <Wheat className="h-3 w-3" />}
                                                        <span className="capitalize">{u.role || 'student'}</span>
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-4">
                                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                                                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Active
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-4 text-right">
                                                    {!isAdmin && (
                                                        <Button 
                                                            variant="ghost" 
                                                            size="sm" 
                                                            disabled={isDeleting}
                                                            onClick={() => handleDelete(u)} 
                                                            className="h-8 px-2 text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg gap-1"
                                                        >
                                                            {isDeleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                                                            Delete
                                                        </Button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card>

            </div>
        </AdminLayout>
    );
}