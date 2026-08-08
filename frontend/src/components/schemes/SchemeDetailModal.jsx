import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CheckCircle2, XCircle, AlertTriangle, FileText, Check, X, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

export function SchemeDetailModal({ scheme, open, onClose }) {
    const { t, tr } = useLanguage();
    
    if (!scheme) return null;

    const statusConfig = {
        eligible: {
            icon: CheckCircle2,
            labelKey: 'schemes.eligible',
            variant: 'eligible',
            textClass: 'text-emerald-700',
            bgClass: 'bg-emerald-50 border border-emerald-200',
        },
        rejected: {
            icon: XCircle,
            labelKey: 'schemes.notEligible',
            variant: 'rejected',
            textClass: 'text-rose-700',
            bgClass: 'bg-rose-50 border border-rose-200',
        },
        conditional: {
            icon: AlertTriangle,
            labelKey: 'schemes.conditional',
            variant: 'conditional',
            textClass: 'text-amber-900',
            bgClass: 'bg-amber-50 border border-amber-200',
        },
    };

    const config = statusConfig[scheme.status] || statusConfig.eligible;
    const StatusIcon = config.icon;
    const requiredDocs = scheme.requiredDocuments || [];
    const availableCount = requiredDocs.filter(d => d.available).length;
    const totalCount = requiredDocs.length;

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 border-border">
                <DialogHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <span className="inline-block px-2.5 py-0.5 mb-2 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200 uppercase">
                                {tr(scheme.category)}
                            </span>
                            <DialogTitle className="font-display text-2xl font-black text-foreground">
                                {tr(scheme.name)}
                            </DialogTitle>
                        </div>
                        <Badge variant={config.variant} className="flex items-center gap-1.5 shrink-0 text-xs font-bold py-1 px-3">
                            <StatusIcon className="h-4 w-4"/>
                            {t(config.labelKey)}
                        </Badge>
                    </div>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Description */}
                    <div>
                        <h4 className="font-display font-bold text-sm text-foreground mb-1">{t('schemes.aboutThisScheme')}</h4>
                        <p className="text-xs text-muted-foreground font-medium leading-relaxed">{tr(scheme.description)}</p>
                    </div>

                    {/* Benefits */}
                    <div className={cn("p-4 rounded-2xl", config.bgClass)}>
                        <h4 className="font-display font-bold text-xs text-foreground mb-1 flex items-center gap-2">
                            <Info className="h-4 w-4 text-[#0F6B73]"/>
                            {t('schemes.benefits')}
                        </h4>
                        <p className={cn("text-xs font-extrabold", config.textClass)}>{tr(scheme.benefits)}</p>
                    </div>

                    {/* Eligibility Decision */}
                    <div className="border border-border/80 rounded-2xl p-4 bg-[#FAFBFC] space-y-2">
                        <h4 className="font-display font-bold text-xs text-foreground flex items-center gap-2">
                            <StatusIcon className={cn("h-4 w-4", config.textClass)}/>
                            {t('schemes.eligibilityDecision')}
                        </h4>
                        <p className="text-xs text-muted-foreground font-medium">{tr(scheme.reason)}</p>
                        
                        {scheme.conditionalNote && (
                            <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                                <p className="text-xs text-amber-900 font-bold">
                                    <AlertTriangle className="h-3.5 w-3.5 inline mr-1.5 text-[#F5A623]"/>
                                    {tr(scheme.conditionalNote)}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Required Documents */}
                    {totalCount > 0 && (
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="font-display font-bold text-xs text-foreground flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-[#0F6B73]"/>
                                    {t('schemes.requiredDocuments')}
                                </h4>
                                <span className="text-xs text-muted-foreground font-semibold">
                                    {availableCount} of {totalCount} Available
                                </span>
                            </div>
                            
                            <div className="space-y-2">
                                {requiredDocs.map((doc, idx) => (
                                    <div key={doc.id || idx} className={cn("flex items-center justify-between p-3 rounded-xl border transition-colors text-xs", doc.available
                                        ? "bg-emerald-50/60 border-emerald-200 text-emerald-900 font-bold"
                                        : "bg-[#FAFBFC] border-border text-muted-foreground font-medium")}>
                                        <div className="flex items-center gap-2.5">
                                            {doc.available ? (<Check className="h-4 w-4 text-emerald-600"/>) : (<X className="h-4 w-4 text-muted-foreground"/>)}
                                            <span>{tr(doc.name)}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {doc.mandatory && (<span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">Required</span>)}
                                            {doc.available ? (<span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">Available</span>) : (<span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">Missing</span>)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-border/80">
                        <Button variant="outline" onClick={onClose} className="flex-1 h-11 text-xs font-bold rounded-xl border-border">
                            {t('schemes.close')}
                        </Button>
                        {scheme.status !== 'rejected' && (
                            <Button 
                                className="flex-1 h-11 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs"
                                onClick={() => {
                                    onClose();
                                    window.location.href = '/dashboard/action-plan';
                                }}
                            >
                                {t('schemes.startApplication')}
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
