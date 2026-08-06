import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { CheckCircle2, XCircle, AlertTriangle, ChevronRight, TrendingUp, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

export function SchemeCard({ scheme, onViewDetails }) {
    const { t, tr } = useLanguage();

    const statusConfig = {
        eligible: {
            icon: CheckCircle2,
            labelKey: 'schemes.eligible',
            variant: 'eligible',
            borderClass: 'border-2 border-success/30 hover:border-success',
            iconBg: 'bg-success/15 border border-success/30',
            iconColor: 'text-success',
        },
        rejected: {
            icon: XCircle,
            labelKey: 'schemes.notEligible',
            variant: 'rejected',
            borderClass: 'border-2 border-destructive/30 hover:border-destructive',
            iconBg: 'bg-destructive/15 border border-destructive/30',
            iconColor: 'text-destructive',
        },
        conditional: {
            icon: AlertTriangle,
            labelKey: 'schemes.conditional',
            variant: 'conditional',
            borderClass: 'border-2 border-warning/30 hover:border-warning',
            iconBg: 'bg-warning/15 border border-warning/30',
            iconColor: 'text-warning-foreground',
        },
    };

    const config = statusConfig[scheme.status] || statusConfig.eligible;
    const StatusIcon = config.icon;

    return (
        <Card className={cn("relative overflow-hidden transition-colors border-2 shadow-card rounded-3xl bg-card flex flex-col justify-between h-full font-sans", config.borderClass)}>
            <div>
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                            <Badge variant="category" className="mb-2 text-xs font-bold uppercase tracking-wider">{tr(scheme.category)}</Badge>
                            <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                                {tr(scheme.name)}
                            </h3>
                        </div>
                        <div className={cn("flex items-center justify-center h-10 w-10 rounded-2xl shrink-0", config.iconBg)}>
                            <StatusIcon className={cn("h-5 w-5", config.iconColor)}/>
                        </div>
                    </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed font-medium">
                        {tr(scheme.description)}
                    </p>
                    
                    <div className="flex items-center gap-3 p-3 bg-muted/50 border border-border rounded-2xl">
                        <Sparkles className="h-4 w-4 text-secondary shrink-0"/>
                        <div className="flex-1 min-w-0">
                            <span className="text-[11px] font-bold text-muted-foreground uppercase">{t('schemes.benefits')}</span>
                            <p className="text-xs sm:text-sm font-bold text-foreground truncate">{tr(scheme.benefits)}</p>
                        </div>
                    </div>
                    
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                            <div className="flex items-center gap-1.5 text-foreground">
                                <TrendingUp className="h-3.5 w-3.5 text-primary"/>
                                <span>{t('schemes.matchScore')}</span>
                            </div>
                            <span className="text-primary font-extrabold">{scheme.relevanceScore}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden border border-border">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${scheme.relevanceScore}%` }}/>
                        </div>
                    </div>

                    <Badge variant={config.variant} className="w-full justify-center py-2 text-xs font-bold rounded-xl border">
                        <StatusIcon className="h-3.5 w-3.5 mr-1.5"/>
                        {t(config.labelKey)}
                    </Badge>
                </CardContent>
            </div>
            
            <CardFooter className="pt-2 pb-5">
                <Button 
                    variant="outline" 
                    className="w-full font-bold h-10 rounded-xl border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors text-xs gap-1" 
                    onClick={() => onViewDetails(scheme)}
                >
                    <span>{t('schemes.viewDetails')}</span>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
}
