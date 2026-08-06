import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useSchemes } from '@/contexts/SchemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { FileText, Plus, Pencil, Trash2, GraduationCap, Wheat, RefreshCw, AlertCircle } from 'lucide-react';

const emptyForm = {
    id: '',
    name: '',
    category: 'Education',
    targetGroup: 'student',
    description: '',
    benefits: '',
    relevanceScore: 80,
    status: 'eligible',
};

export default function AdminSchemes() {
    const { schemes, addScheme, updateScheme, deleteScheme, resetSchemes } = useSchemes();
    const { t, tr } = useLanguage();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');

    const openAdd = () => {
        setEditingId(null);
        setForm(emptyForm);
        setError('');
        setDialogOpen(true);
    };

    const openEdit = (scheme) => {
        setEditingId(scheme.id);
        setForm({
            id: scheme.id,
            name: scheme.name,
            category: scheme.category,
            targetGroup: scheme.targetGroup,
            description: scheme.description,
            benefits: scheme.benefits,
            relevanceScore: scheme.relevanceScore,
            status: scheme.status,
        });
        setError('');
        setDialogOpen(true);
    };

    const handleSave = () => {
        setError('');
        if (!form.name.trim() || !form.description.trim() || !form.benefits.trim()) {
            setError(t('admin.schemes.formError'));
            return;
        }
        if (editingId) {
            updateScheme(editingId, form);
        } else {
            addScheme(form);
        }
        setDialogOpen(false);
    };

    const handleDelete = (scheme) => {
        deleteScheme(scheme.id);
    };

    const setField = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

    return (
        <AdminLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl font-sans text-foreground">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                <FileText className="h-3.5 w-3.5" />
                                Scheme Catalog Management
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Welfare Schemes Database
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            Add, update, or remove student scholarships and farmer subsidy records.
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <Button variant="outline" className="h-10 px-4 text-xs font-bold border-border bg-white rounded-xl gap-2 shadow-xs" onClick={resetSchemes}>
                            <RefreshCw className="h-4 w-4 text-muted-foreground"/>
                            {t('admin.schemes.reset')}
                        </Button>
                        <Button className="h-10 px-5 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs gap-2" onClick={openAdd}>
                            <Plus className="h-4 w-4"/>
                            {t('admin.schemes.add')}
                        </Button>
                    </div>
                </div>

                {/* SCHEME TABLE */}
                <Card className="bg-white border border-border/80 rounded-2xl shadow-xs overflow-hidden">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs text-left">
                                <thead>
                                    <tr className="border-b border-border/80 bg-[#FAFBFC] text-muted-foreground font-bold uppercase tracking-wider">
                                        <th className="px-5 py-3.5">{t('admin.schemes.name')}</th>
                                        <th className="px-5 py-3.5">{t('admin.schemes.category')}</th>
                                        <th className="px-5 py-3.5">{t('admin.schemes.target')}</th>
                                        <th className="px-5 py-3.5">{t('admin.schemes.benefits')}</th>
                                        <th className="px-5 py-3.5">{t('admin.schemes.score')}</th>
                                        <th className="px-5 py-3.5 text-right">{t('admin.schemes.actions')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/60">
                                    {schemes.map((scheme) => (
                                        <tr key={scheme.id || scheme._id} className="hover:bg-[#FAFBFC] transition-colors">
                                            <td className="px-5 py-4 font-display font-bold text-foreground max-w-xs">
                                                {tr(scheme.name)}
                                            </td>
                                            <td className="px-5 py-4 font-medium">
                                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                                    {tr(scheme.category)}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${scheme.targetGroup === 'student' ? 'bg-indigo-50 text-indigo-900 border-indigo-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                                    {scheme.targetGroup === 'student' ? <GraduationCap className="h-3 w-3" /> : <Wheat className="h-3 w-3" />}
                                                    <span className="capitalize">{scheme.targetGroup}</span>
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 font-extrabold text-[#0F6B73] truncate max-w-xs">
                                                {tr(scheme.benefits)}
                                            </td>
                                            <td className="px-5 py-4 font-bold text-foreground">
                                                {scheme.relevanceScore}%
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="sm" 
                                                        onClick={() => openEdit(scheme)}
                                                        className="h-8 w-8 p-0 text-[#0F6B73] hover:bg-[#0F6B73]/10 rounded-xl"
                                                    >
                                                        <Pencil className="h-4 w-4"/>
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="sm" 
                                                        onClick={() => handleDelete(scheme)}
                                                        className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10 rounded-xl"
                                                    >
                                                        <Trash2 className="h-4 w-4"/>
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* EDIT/ADD DIALOG */}
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="sm:max-w-lg bg-white rounded-3xl p-6 border-border">
                        <DialogHeader className="pb-3 border-b border-border/80">
                            <DialogTitle className="font-display text-xl font-black text-foreground">
                                {editingId ? t('admin.schemes.editTitle') : t('admin.schemes.addTitle')}
                            </DialogTitle>
                            <DialogDescription className="text-xs font-semibold text-muted-foreground">
                                Fill in official scheme specifications and benefit details.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4 pt-2">
                            {error && (
                                <div className="flex items-center gap-2 p-2.5 bg-destructive/10 text-destructive rounded-xl text-xs font-bold border border-destructive/20">
                                    <AlertCircle className="h-4 w-4 shrink-0" />
                                    <span>{error}</span>
                                </div>
                            )}

                            <div className="space-y-1">
                                <Label className="text-xs font-bold text-foreground">{t('admin.schemes.name')}</Label>
                                <Input 
                                    value={form.name} 
                                    onChange={(e) => setField('name', e.target.value)} 
                                    placeholder="e.g. PM Vidya Lakshmi Scholarship" 
                                    className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label className="text-xs font-bold text-foreground">{t('admin.schemes.category')}</Label>
                                    <Select value={form.category} onValueChange={(v) => setField('category', v)}>
                                        <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Education">Education</SelectItem>
                                            <SelectItem value="Agriculture">Agriculture</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs font-bold text-foreground">{t('admin.schemes.target')}</Label>
                                    <Select value={form.targetGroup} onValueChange={(v) => setField('targetGroup', v)}>
                                        <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="student">Student</SelectItem>
                                            <SelectItem value="farmer">Farmer</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <Label className="text-xs font-bold text-foreground">{t('admin.schemes.benefits')}</Label>
                                <Input 
                                    value={form.benefits} 
                                    onChange={(e) => setField('benefits', e.target.value)} 
                                    placeholder="e.g. ₹50,000/yr tuition fee waiver" 
                                    className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label className="text-xs font-bold text-foreground">{t('admin.schemes.description')}</Label>
                                <Textarea 
                                    value={form.description} 
                                    onChange={(e) => setField('description', e.target.value)} 
                                    placeholder="Detailed scheme description and eligibility requirements..." 
                                    rows={3} 
                                    className="border-border bg-[#FAFBFC] text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/80">
                                <Button variant="outline" onClick={() => setDialogOpen(false)} className="h-10 px-4 text-xs font-bold rounded-xl border-border">
                                    Cancel
                                </Button>
                                <Button onClick={handleSave} className="h-10 px-5 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl">
                                    Save Scheme
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>

            </div>
        </AdminLayout>
    );
}