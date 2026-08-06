import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ReminderCard } from '@/components/reminders/ReminderCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockReminders } from '@/lib/mockData';
import { useLanguage } from '@/contexts/LanguageContext';
import { fetchApi } from '@/lib/api';
import { Bell, Calendar, CheckCircle2, RefreshCw, AlertCircle, User, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function DashboardReminders() {
    const { t } = useLanguage();
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadReminders = async () => {
        setLoading(true);
        try {
            const data = await fetchApi('/reminders');
            if (data.success && Array.isArray(data.reminders) && data.reminders.length > 0) {
                setReminders(data.reminders.map(r => ({ ...r, id: r._id || r.id })));
            } else {
                setReminders(mockReminders);
            }
        } catch {
            setReminders(mockReminders);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReminders();
    }, []);

    const pendingReminders = reminders.filter(r => r.status === 'pending');
    const completedReminders = reminders.filter(r => r.status === 'completed');
    const today = new Date();
    const upcomingCount = pendingReminders.filter(r => new Date(r.date) >= today).length;
    const overdueCount = pendingReminders.filter(r => new Date(r.date) < today).length;

    const handleMarkComplete = async (id) => {
        setReminders(prev => prev.map(r => r.id === id || r._id === id ? { ...r, status: 'completed' } : r));
        try {
            await fetchApi(`/reminders/${id}`, {
                method: 'PATCH',
                body: JSON.stringify({ status: 'completed' }),
            });
        } catch (err) {
            console.error('Failed to mark reminder complete on server:', err);
        }
    };

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-5xl font-sans">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                <Bell className="h-3.5 w-3.5" />
                                Deadline Notifications & Alerts
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Scheme Deadline Calendar
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            Never miss an upcoming scholarship renewal or agricultural subsidy portal closing date.
                        </p>
                    </div>

                    <Button variant="outline" className="h-10 px-4 text-xs font-bold border-border bg-white rounded-xl gap-2 shadow-xs shrink-0" onClick={loadReminders}>
                        <RefreshCw className="h-4 w-4 text-[#0F6B73]"/>
                        Sync Reminders
                    </Button>
                </div>

                {/* SUMMARY CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white border border-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
                        <div className="h-11 w-11 rounded-xl bg-teal-100 text-[#0F6B73] flex items-center justify-center shrink-0">
                            <Calendar className="h-6 w-6 text-[#0F6B73]"/>
                        </div>
                        <div>
                            <p className="font-display text-2xl font-black text-foreground">{upcomingCount}</p>
                            <p className="text-xs font-bold text-muted-foreground">Upcoming Deadlines</p>
                        </div>
                    </div>

                    <div className="bg-white border border-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
                        <div className="h-11 w-11 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
                            <AlertCircle className="h-6 w-6 text-rose-600"/>
                        </div>
                        <div>
                            <p className="font-display text-2xl font-black text-foreground">{overdueCount}</p>
                            <p className="text-xs font-bold text-muted-foreground">Overdue Alerts</p>
                        </div>
                    </div>

                    <div className="bg-white border border-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
                        <div className="h-11 w-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="h-6 w-6 text-emerald-600"/>
                        </div>
                        <div>
                            <p className="font-display text-2xl font-black text-foreground">{completedReminders.length}</p>
                            <p className="text-xs font-bold text-muted-foreground">Completed Tasks</p>
                        </div>
                    </div>
                </div>

                {/* TABS CONTAINER */}
                <Tabs defaultValue="pending" className="space-y-6">
                    <TabsList className="bg-white border border-border/80 p-1.5 rounded-2xl w-full sm:w-auto inline-flex h-auto gap-1">
                        <TabsTrigger value="pending" className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#0F6B73] data-[state=active]:text-white transition-all">
                            Pending & Upcoming ({pendingReminders.length})
                        </TabsTrigger>
                        <TabsTrigger value="completed" className="rounded-xl px-4 py-2 text-xs font-bold data-[state=active]:bg-[#0F6B73] data-[state=active]:text-white transition-all">
                            Completed ({completedReminders.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="pending" className="space-y-4">
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-[#0F6B73]"/>
                            </div>
                        ) : pendingReminders.length > 0 ? (
                            <div className="grid gap-4 md:grid-cols-2">
                                {pendingReminders.map((reminder) => (
                                    <ReminderCard key={reminder.id || reminder._id} reminder={reminder} onComplete={handleMarkComplete}/>
                                ))}
                            </div>
                        ) : (
                            <div className="p-12 text-center bg-white border border-border/80 rounded-3xl space-y-3">
                                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                                <h3 className="font-display font-bold text-lg text-foreground">All Deadlines Up to Date!</h3>
                                <p className="text-xs text-muted-foreground font-medium max-w-sm mx-auto">
                                    You have no pending application deadlines or overdue tasks.
                                </p>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="completed" className="space-y-4">
                        {completedReminders.length > 0 ? (
                            <div className="grid gap-4 md:grid-cols-2">
                                {completedReminders.map((reminder) => (
                                    <ReminderCard key={reminder.id || reminder._id} reminder={reminder} onComplete={handleMarkComplete}/>
                                ))}
                            </div>
                        ) : (
                            <div className="p-12 text-center bg-white border border-border/80 rounded-3xl">
                                <p className="text-xs text-muted-foreground font-medium">No completed reminders yet.</p>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>

            </div>
        </DashboardLayout>
    );
}
