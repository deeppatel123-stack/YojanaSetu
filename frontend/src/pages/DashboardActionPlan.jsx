import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ActionStepCard } from '@/components/action-plan/ActionStepCard';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockActionSteps } from '@/lib/mockData';
import { useLanguage } from '@/contexts/LanguageContext';
import { fetchApi } from '@/lib/api';
import { CheckCircle2, Clock, PlayCircle, Loader2, ClipboardList, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function DashboardActionPlan() {
    const { t } = useLanguage();
    const [steps, setSteps] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadSteps = async () => {
            setLoading(true);
            try {
                const data = await fetchApi('/action-steps');
                if (data.success && Array.isArray(data.steps) && data.steps.length > 0) {
                    const formatted = data.steps.map(s => ({
                        ...s,
                        id: s._id || s.id,
                    }));
                    setSteps(formatted);
                } else {
                    setSteps(mockActionSteps);
                }
            } catch {
                setSteps(mockActionSteps);
            } finally {
                setLoading(false);
            }
        };

        loadSteps();
    }, []);

    const completedCount = steps.filter(s => s.status === 'completed').length;
    const inProgressCount = steps.filter(s => s.status === 'in-progress').length;
    const pendingCount = steps.filter(s => s.status === 'pending').length;
    const progressPercentage = steps.length ? Math.round((completedCount / steps.length) * 100) : 0;

    const handleStatusChange = async (stepId, newStatus) => {
        setSteps(prev => prev.map(step => step.id === stepId || step._id === stepId ? { ...step, status: newStatus } : step));
        try {
            await fetchApi(`/action-steps/${stepId}`, {
                method: 'PATCH',
                body: JSON.stringify({ status: newStatus }),
            });
        } catch (err) {
            console.error('Failed to update action step on server:', err);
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
                                <ClipboardList className="h-3.5 w-3.5" />
                                Action Plan Roadmap
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Application Task Manager
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            Track required certificate verification, land records, Aadhaar-bank seeding, and portal submission steps.
                        </p>
                    </div>
                </div>

                {/* PROGRESS OVERVIEW CARD */}
                <Card className="bg-white border border-border/80 rounded-2xl p-6 mb-8 shadow-xs">
                    <CardContent className="p-0 space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-display font-bold text-sm text-foreground">Overall Completion Progress</h3>
                                    <span className="text-xs font-extrabold text-[#0F6B73] bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                                        {completedCount} of {steps.length} Steps Completed ({progressPercentage}%)
                                    </span>
                                </div>
                                <div className="h-2.5 bg-[#FAFBFC] rounded-full overflow-hidden border border-border/80">
                                    <div className="h-full bg-[#0F6B73] rounded-full transition-all duration-300" style={{ width: `${progressPercentage}%` }} />
                                </div>
                            </div>

                            <div className="flex items-center gap-6 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-border/70">
                                <div className="flex items-center gap-2.5">
                                    <div className="h-9 w-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                                        <CheckCircle2 className="h-5 w-5 text-emerald-600"/>
                                    </div>
                                    <div>
                                        <p className="font-display text-lg font-black text-foreground">{completedCount}</p>
                                        <p className="text-[11px] font-bold text-muted-foreground">Completed</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <div className="h-9 w-9 rounded-xl bg-[#0F6B73]/10 text-[#0F6B73] flex items-center justify-center">
                                        <PlayCircle className="h-5 w-5"/>
                                    </div>
                                    <div>
                                        <p className="font-display text-lg font-black text-foreground">{inProgressCount}</p>
                                        <p className="text-[11px] font-bold text-muted-foreground">In Progress</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <div className="h-9 w-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-[#F5A623]"/>
                                    </div>
                                    <div>
                                        <p className="font-display text-lg font-black text-foreground">{pendingCount}</p>
                                        <p className="text-[11px] font-bold text-muted-foreground">Pending</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* TIMELINE STEPS */}
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="h-8 w-8 animate-spin text-[#0F6B73]"/>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {steps.map((step, index) => (
                            <ActionStepCard 
                                key={step.id || step._id} 
                                step={step} 
                                index={index} 
                                onStatusChange={handleStatusChange}
                            />
                        ))}
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
}
