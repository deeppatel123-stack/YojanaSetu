import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useLanguage } from '@/contexts/LanguageContext';
export function Footer() {
    const { t } = useLanguage();
    return (<footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo className="h-8 w-8 rounded-lg"/>
            <div>
              <p className="font-display font-semibold text-foreground">YojanaSetu</p>
              <p className="text-xs text-muted-foreground">{t('footer.tagline')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-primary transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-primary transition-colors">{t('footer.help')}</a>
            <Link to="/admin/login" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <ShieldCheck className="h-4 w-4"/>
              {t('footer.adminPortal')}
            </Link>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">{t('footer.rights')}</p>
        </div>
      </div>
    </footer>);
}
