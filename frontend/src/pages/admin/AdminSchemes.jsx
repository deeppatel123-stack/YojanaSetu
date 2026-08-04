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
        }
        else {
            addScheme(form);
        }
        setDialogOpen(false);
    };
    const handleDelete = (scheme) => {
        deleteScheme(scheme.id);
    };
    const statusKey = (status) => status === 'eligible' ? 'schemes.eligible' : status === 'conditional' ? 'schemes.conditional' : 'schemes.notEligible';
    const statusVariant = (status) => status === 'eligible' ? 'success' : status === 'conditional' ? 'warning' : 'destructive';
    const setField = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
    return (<AdminLayout>
      <div className="container mx-auto px-4 py-6 md:py-8 max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <FileText className="h-6 w-6 text-primary"/>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{t('admin.schemes')}</h1>
            </div>
            <p className="text-muted-foreground">{t('admin.schemesDesc')}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2" onClick={resetSchemes}>
              <RefreshCw className="h-4 w-4"/>
              {t('admin.schemes.reset')}
            </Button>
            <Button variant="hero" className="gap-2" onClick={openAdd}>
              <Plus className="h-4 w-4"/>
              {t('admin.schemes.add')}
            </Button>
          </div>
        </div>

        <Card className="shadow-card">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.schemes.name')}</th>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.schemes.category')}</th>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.schemes.audience')}</th>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.schemes.matchScore')}</th>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">{t('admin.schemes.status')}</th>
                    <th className="text-right font-medium text-muted-foreground px-4 py-3">{t('admin.schemes.actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {schemes.map((scheme) => (<tr key={scheme.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">{tr(scheme.name)}</td>
                      <td className="px-4 py-3"><Badge variant="category">{tr(scheme.category)}</Badge></td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-1.5 capitalize text-foreground">
                          {scheme.targetGroup === 'student' ? (<GraduationCap className="h-4 w-4 text-primary"/>) : (<Wheat className="h-4 w-4 text-warning"/>)}
                          {scheme.targetGroup === 'student' ? t('admin.roles.students') : t('admin.roles.farmers')}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-primary">{scheme.relevanceScore}%</td>
                      <td className="px-4 py-3"><Badge variant={statusVariant(scheme.status)}>{t(statusKey(scheme.status))}</Badge></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="sm" className="gap-1.5" onClick={() => openEdit(scheme)}>
                            <Pencil className="h-4 w-4"/>
                            {t('admin.schemes.edit')}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5" onClick={() => handleDelete(scheme)}>
                            <Trash2 className="h-4 w-4"/>
                            {t('admin.schemes.delete')}
                          </Button>
                        </div>
                      </td>
                    </tr>))}
                  {schemes.length === 0 && (<tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">{t('admin.schemes.empty')}</td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display text-xl">
                {editingId ? t('admin.schemes.editTitle') : t('admin.schemes.addTitle')}
              </DialogTitle>
              <DialogDescription>{t('admin.schemes.formDesc')}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {error && (<div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0"/>
                  {error}
                </div>)}

              <div className="space-y-2">
                <Label>{t('admin.schemes.name')}</Label>
                <Input value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder={t('admin.schemes.namePlaceholder')}/>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>{t('admin.schemes.category')}</Label>
                  <Select value={form.category} onValueChange={(value) => setField('category', value)}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Education">{tr('Education')}</SelectItem>
                      <SelectItem value="Agriculture">{tr('Agriculture')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t('admin.schemes.audience')}</Label>
                  <Select value={form.targetGroup} onValueChange={(value) => setField('targetGroup', value)}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">{t('admin.roles.students')}</SelectItem>
                      <SelectItem value="farmer">{t('admin.roles.farmers')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t('admin.schemes.matchScore')}</Label>
                  <Input type="number" min={0} max={100} value={form.relevanceScore} onChange={(e) => setField('relevanceScore', Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}/>
                </div>
                <div className="space-y-2">
                  <Label>{t('admin.schemes.status')}</Label>
                  <Select value={form.status} onValueChange={(value) => setField('status', value)}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="eligible">{t('schemes.eligible')}</SelectItem>
                      <SelectItem value="conditional">{t('schemes.conditional')}</SelectItem>
                      <SelectItem value="rejected">{t('schemes.notEligible')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t('admin.schemes.description')}</Label>
                <Textarea rows={3} value={form.description} onChange={(e) => setField('description', e.target.value)} placeholder={t('admin.schemes.descriptionPlaceholder')}/>
              </div>

              <div className="space-y-2">
                <Label>{t('admin.schemes.benefits')}</Label>
                <Textarea rows={2} value={form.benefits} onChange={(e) => setField('benefits', e.target.value)} placeholder={t('admin.schemes.benefitsPlaceholder')}/>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  {t('admin.schemes.cancel')}
                </Button>
                <Button variant="hero" onClick={handleSave}>
                  {editingId ? t('admin.schemes.save') : t('admin.schemes.create')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>);
}