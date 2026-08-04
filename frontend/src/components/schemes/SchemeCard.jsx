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
            bgClass: 'bg-success/[0.04] border-success/25 hover:border-success/50',
            iconBg: 'bg-success/15',
            iconColor: 'text-success',
        },
        rejected: {
            icon: XCircle,
            labelKey: 'schemes.notEligible',
            variant: 'rejected',
            bgClass: 'bg-destructive/[0.04] border-destructive/25 hover:border-destructive/50',
            iconBg: 'bg-destructive/15',
            iconColor: 'text-destructive',
        },
        conditional: {
            icon: AlertTriangle,
            labelKey: 'schemes.conditional',
            variant: 'conditional',
            bgClass: 'bg-warning/[0.04] border-warning/25 hover:border-warning/50',
            iconBg: 'bg-warning/15',
            iconColor: 'text-warning',
        },
    };
    const config = statusConfig[scheme.status];
    const StatusIcon = config.icon;
    return (<Card className={cn("group relative overflow-hidden transition-all duration-300 hover:shadow-elevated border-2 hover-lift", config.bgClass)}>
      {/* Decorative Element */}
      <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-2xl bg-primary/[0.04]"/>
      
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <Badge variant="category" className="mb-3 text-xs">{tr(scheme.category)}</Badge>
            <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
              {tr(scheme.name)}
            </h3>
          </div>
          <div className={cn("flex items-center justify-center h-10 w-10 rounded-xl shrink-0 transition-transform group-hover:scale-110", config.iconBg)}>
            <StatusIcon className={cn("h-5 w-5", config.iconColor)}/>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-5">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {tr(scheme.description)}
        </p>
        
        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
          <Sparkles className="h-4 w-4 text-secondary shrink-0"/>
          <div className="flex-1 min-w-0">
            <span className="text-xs text-muted-foreground">{t('schemes.benefits')}</span>
            <p className="text-sm font-semibold text-foreground truncate">{tr(scheme.benefits)}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary"/>
              <span className="font-medium text-foreground">{t('schemes.matchScore')}</span>
            </div>
            <span className="font-bold text-primary">{scheme.relevanceScore}%</span>
          </div>
          <div className="h-2.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-1000 animate-progress-fill" style={{ width: `${scheme.relevanceScore}%` }}/>
          </div>
        </div>

        <Badge variant={config.variant} className="w-full justify-center py-2 text-sm font-semibold">
          <StatusIcon className="h-4 w-4 mr-2"/>
          {t(config.labelKey)}
        </Badge>
      </CardContent>
      
      <CardFooter className="pt-0 pb-5">
        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 font-semibold" onClick={() => onViewDetails(scheme)}>
          {t('schemes.viewDetails')}
          <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform"/>
        </Button>
      </CardFooter>
    </Card>);
}
