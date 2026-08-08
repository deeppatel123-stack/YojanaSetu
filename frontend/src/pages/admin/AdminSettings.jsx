import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { ShieldCheck, Database, Save, CheckCircle2, RefreshCw, Key, Bell } from 'lucide-react';

export default function AdminSettings() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [saved, setSaved] = useState(false);
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [autoSync, setAutoSync] = useState(true);
    const [portalName, setPortalName] = useState('YojanaSetu National Portal');

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <AdminLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-5xl font-sans text-foreground">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                Governance Controls
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Platform Settings & Configuration
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            Manage database synchronization, system notification parameters, and officer security.
                        </p>
                    </div>

                    <Button onClick={handleSave} className="h-10 px-5 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs gap-2 shrink-0">
                        {saved ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
                        {saved ? 'Settings Saved' : 'Save Changes'}
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    
                    {/* PORTAL CONFIGURATION */}
                    <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
                        <CardHeader className="p-0 pb-3 border-b border-border/70 flex flex-row items-center gap-2">
                            <Database className="h-5 w-5 text-[#0F6B73]" />
                            <CardTitle className="font-display text-base font-extrabold text-foreground">
                                Portal Identity & Database
                            </CardTitle>
                        </CardHeader>

                        <form onSubmit={handleSave} className="space-y-4 pt-2">
                            <div className="space-y-1">
                                <Label className="text-xs font-bold text-foreground">Official Portal Name</Label>
                                <Input 
                                    value={portalName} 
                                    onChange={(e) => setPortalName(e.target.value)} 
                                    className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label className="text-xs font-bold text-foreground">Admin Officer Email</Label>
                                <Input 
                                    value={user?.email || 'admin@yojanasetu.gov.in'} 
                                    readOnly
                                    className="h-10 border-border bg-slate-100 text-xs font-medium rounded-xl text-muted-foreground cursor-not-allowed"
                                />
                            </div>

                            <div className="flex items-center justify-between p-3.5 bg-[#FAFBFC] border border-border/80 rounded-xl">
                                <div>
                                    <Label className="text-xs font-bold text-foreground cursor-pointer">Auto DB Synchronization</Label>
                                    <p className="text-[11px] text-muted-foreground font-medium">Keep NSP and PM-KISAN database records synced</p>
                                </div>
                                <Switch checked={autoSync} onCheckedChange={setAutoSync} />
                            </div>
                        </form>
                    </Card>

                    {/* NOTIFICATION & SECURITY */}
                    <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
                        <CardHeader className="p-0 pb-3 border-b border-border/70 flex flex-row items-center gap-2">
                            <Bell className="h-5 w-5 text-[#0F6B73]" />
                            <CardTitle className="font-display text-base font-extrabold text-foreground">
                                Notifications & Security
                            </CardTitle>
                        </CardHeader>

                        <div className="space-y-4 pt-2">
                            <div className="flex items-center justify-between p-3.5 bg-[#FAFBFC] border border-border/80 rounded-xl">
                                <div>
                                    <Label className="text-xs font-bold text-foreground cursor-pointer">System Notification Alerts</Label>
                                    <p className="text-[11px] text-muted-foreground font-medium">Receive real-time alerts when new schemes are created</p>
                                </div>
                                <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
                            </div>

                            <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl space-y-2">
                                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F6B73]">
                                    <Key className="h-4 w-4" />
                                    <span>Officer Authentication Status</span>
                                </div>
                                <p className="text-[11px] text-teal-900 font-medium">
                                    JWT Session Token is Active and secured with Role-Based Access Control (RBAC).
                                </p>
                            </div>
                        </div>
                    </Card>

                </div>

            </div>
        </AdminLayout>
    );
}
