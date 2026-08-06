import { Link } from 'react-router-dom';
import { ShieldCheck, ExternalLink, GraduationCap, Wheat, Heart } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-card border-t border-border/80 text-foreground pt-16 pb-8">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Top Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-border/70">
                    
                    {/* Brand Column */}
                    <div className="lg:col-span-2 space-y-4 pr-0 lg:pr-6">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <Logo className="h-10 w-10" />
                            <div>
                                <span className="font-display text-2xl font-black text-foreground tracking-tight block">
                                    Yojana<span className="text-[#0F6B73]">Setu</span>
                                </span>
                                <span className="text-xs font-bold text-muted-foreground">
                                    Student & Farmer Benefit Discovery
                                </span>
                            </div>
                        </Link>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-md font-medium">
                            YojanaSetu is India's dedicated AI-powered government benefits discovery platform for <strong className="text-foreground">Students</strong> and <strong className="text-foreground">Farmers</strong>. Helping young scholars find scholarships and farmers access agricultural subsidies transparently.
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0F6B73]/10 text-[#0F6B73] border border-[#0F6B73]/20">
                                <GraduationCap className="h-3.5 w-3.5" />
                                Student Scholarships
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#F5A623]/15 text-amber-900 border border-[#F5A623]/30">
                                <Wheat className="h-3.5 w-3.5 text-[#F5A623]" />
                                Farmer Subsidies
                            </span>
                        </div>
                    </div>

                    {/* Section 1: Platform */}
                    <div className="space-y-3">
                        <p className="font-display text-xs font-extrabold text-foreground uppercase tracking-wider">
                            Platform
                        </p>
                        <ul className="space-y-2 text-sm font-medium text-muted-foreground">
                            <li>
                                <Link to="/register" className="hover:text-[#0F6B73] transition-colors">
                                    Get Started Free
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/schemes" className="hover:text-[#0F6B73] transition-colors">
                                    Student Scholarships
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/schemes" className="hover:text-[#0F6B73] transition-colors">
                                    Agriculture Subsidies
                                </Link>
                            </li>
                            <li>
                                <Link to="/login" className="hover:text-[#0F6B73] transition-colors">
                                    Citizen Login
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Section 2: Resources & Portals */}
                    <div className="space-y-3">
                        <p className="font-display text-xs font-extrabold text-foreground uppercase tracking-wider">
                            Resources
                        </p>
                        <ul className="space-y-2 text-sm font-medium text-muted-foreground">
                            <li>
                                <a 
                                    href="https://scholarships.gov.in" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="hover:text-[#0F6B73] transition-colors inline-flex items-center gap-1.5"
                                >
                                    National Scholarship Portal <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="https://pmkisan.gov.in" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="hover:text-[#0F6B73] transition-colors inline-flex items-center gap-1.5"
                                >
                                    PM-KISAN Portal <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="https://www.myscheme.gov.in" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="hover:text-[#0F6B73] transition-colors inline-flex items-center gap-1.5"
                                >
                                    myScheme Portal <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="https://www.digilocker.gov.in" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="hover:text-[#0F6B73] transition-colors inline-flex items-center gap-1.5"
                                >
                                    DigiLocker Verification <ExternalLink className="h-3 w-3" />
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Section 3: Legal & Support */}
                    <div className="space-y-3">
                        <p className="font-display text-xs font-extrabold text-foreground uppercase tracking-wider">
                            Legal & Support
                        </p>
                        <ul className="space-y-2 text-sm font-medium text-muted-foreground">
                            <li><a href="#" className="hover:text-[#0F6B73] transition-colors">{t('footer.privacy')}</a></li>
                            <li><a href="#" className="hover:text-[#0F6B73] transition-colors">{t('footer.terms')}</a></li>
                            <li><a href="#" className="hover:text-[#0F6B73] transition-colors">{t('footer.help')}</a></li>
                            <li>
                                <Link 
                                    to="/admin/login" 
                                    className="inline-flex items-center gap-1.5 font-bold text-[#0F6B73] hover:underline"
                                >
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    {t('footer.adminPortal')}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer Bar */}
                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-medium">
                    <div className="flex items-center gap-2">
                        <span>{t('footer.rights')}</span>
                        <span className="hidden md:inline">•</span>
                        <span className="inline-flex items-center gap-1 text-foreground/80">
                            Dedicated to Students & Farmers in India <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
                        </span>
                    </div>

                    <div className="flex items-center gap-6">
                        <span className="text-muted-foreground">Digital India Service Initiative</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
