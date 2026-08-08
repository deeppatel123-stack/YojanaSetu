import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { CheckCircle2, XCircle, AlertTriangle, ChevronRight, TrendingUp, Sparkles, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

export function SchemeCard({ scheme, onViewDetails }) {
    const { t, tr } = useLanguage();

    const statusConfig = {
        eligible: {
            icon: CheckCircle2,
            labelKey: 'schemes.eligible',
            variant: 'eligible',
            borderClass: 'border border-border/80 hover:border-[#0F6B73]/50',
            iconBg: 'bg-emerald-100 text-emerald-800',
            badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        },
        rejected: {
            icon: XCircle,
            labelKey: 'schemes.notEligible',
            variant: 'rejected',
            borderClass: 'border border-border/80 hover:border-rose-400',
            iconBg: 'bg-rose-100 text-rose-800',
            badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
        },
        conditional: {
            icon: AlertTriangle,
            labelKey: 'schemes.conditional',
            variant: 'conditional',
            borderClass: 'border border-border/80 hover:border-amber-400',
            iconBg: 'bg-amber-100 text-amber-900',
            badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
        },
    };

    const config = statusConfig[scheme.status] || statusConfig.eligible;
    const StatusIcon = config.icon;

    const handleCardClick = () => {
        if (onViewDetails) {
            onViewDetails(scheme);
        }
    };

    return (
        <Card 
            onClick={handleCardClick}
            className={cn("relative overflow-hidden transition-all duration-200 shadow-xs hover:shadow-md rounded-2xl bg-white flex flex-col justify-between h-full font-sans cursor-pointer group", config.borderClass)}
        >
            <div>
                <CardHeader className="pb-3 pt-5 px-5">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                            <span className="inline-block px-2.5 py-0.5 mb-2 rounded-full text-[10px] font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200 uppercase tracking-wider">
                                {tr(scheme.category)}
                            </span>
                            <h3 className="font-display text-base font-bold text-foreground leading-snug group-hover:text-[#0F6B73] transition-colors">
                                {tr(scheme.name)}
                            </h3>
                        </div>
                        <div className={cn("flex items-center justify-center h-10 w-10 rounded-xl shrink-0 shadow-2xs", config.iconBg)}>
                            <StatusIcon className="h-5 w-5"/>
                        </div>
                    </div>
                </CardHeader>
                
                <CardContent className="space-y-4 px-5 pb-3">
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed font-medium">
                        {tr(scheme.description)}
                    </p>
                    
                    <div className="flex items-center gap-3 p-3 bg-[#FAFBFC] border border-border/70 rounded-xl">
                        <Sparkles className="h-4 w-4 text-[#F5A623] shrink-0"/>
                        <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase">{t('schemes.benefits')}</span>
                            <p className="text-xs font-extrabold text-[#0F6B73] truncate">{tr(scheme.benefits)}</p>
                        </div>
                    </div>
                    
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                            <div className="flex items-center gap-1.5 text-foreground">
                                <TrendingUp className="h-3.5 w-3.5 text-[#0F6B73]"/>
                                <span>{t('schemes.matchScore')}</span>
                            </div>
                            <span className="text-[#0F6B73] font-extrabold">{scheme.relevanceScore}%</span>
                        </div>
                        <div className="h-2 bg-[#FAFBFC] rounded-full overflow-hidden border border-border/80">
                            <div className="h-full bg-[#0F6B73] rounded-full transition-all" style={{ width: `${scheme.relevanceScore}%` }}/>
                        </div>
                    </div>

                    <div className={cn("w-full text-center py-1.5 text-xs font-extrabold rounded-xl border flex items-center justify-center gap-1.5", config.badgeBg)}>
                        <StatusIcon className="h-3.5 w-3.5"/>
                        {t(config.labelKey)}
                    </div>
                </CardContent>
            </div>
            
            <CardFooter className="pt-2 pb-5 px-5">
                <Button 
                    variant="outline" 
                    className="w-full font-extrabold h-10 rounded-xl border border-border bg-white text-[#0F6B73] hover:bg-[#0F6B73] hover:text-white transition-all text-xs gap-1.5" 
                    onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails && onViewDetails(scheme);
                    }}
                >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{t('schemes.viewDetails')}</span>
                    <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
            </CardFooter>
        </Card>
    );
}
