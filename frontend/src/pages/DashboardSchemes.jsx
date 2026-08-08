import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { SchemeCard } from '@/components/schemes/SchemeCard';
import { SchemeDetailModal } from '@/components/schemes/SchemeDetailModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSchemes } from '@/contexts/SchemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Search, Filter, CheckCircle2, XCircle, AlertTriangle, FileText, GraduationCap, Wheat } from 'lucide-react';

const categories = ['All', 'Agriculture', 'Education'];
const statuses = ['All', 'eligible', 'conditional', 'rejected'];

export default function DashboardSchemes() {
    const { t, tr } = useLanguage();
    const { user } = useAuth();
    const { getSchemesByRole } = useSchemes();
    const [selectedScheme, setSelectedScheme] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    
    const userRole = user?.role || 'student';
    const isStudent = userRole === 'student';
    const RoleIcon = isStudent ? GraduationCap : Wheat;
    
    const roleSchemes = getSchemesByRole(userRole);
    const filteredSchemes = roleSchemes.filter((scheme) => {
        const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
        const matchesStatus = selectedStatus === 'All' || scheme.status === selectedStatus;
        return matchesSearch && matchesCategory && matchesStatus;
    });

    const eligibleCount = roleSchemes.filter(s => s.status === 'eligible').length;
    const conditionalCount = roleSchemes.filter(s => s.status === 'conditional').length;
    const rejectedCount = roleSchemes.filter(s => s.status === 'rejected').length;

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl font-sans">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                <FileText className="h-3.5 w-3.5" />
                                {isStudent ? 'Scholarships Catalog' : 'Agricultural Subsidies'}
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Discover Matched Schemes
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            {isStudent
                                ? `Showing ${roleSchemes.length} NSP & State scholarship programs filtered for your education profile.`
                                : `Showing ${roleSchemes.length} central & state agriculture welfare schemes filtered for your landholding profile.`}
                        </p>
                    </div>
                </div>

                {/* STATS SUMMARY BAR */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white border border-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
                        <div className="h-11 w-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <p className="font-display text-2xl font-black text-foreground">{eligibleCount}</p>
                            <p className="text-xs font-bold text-muted-foreground">Directly Eligible</p>
                        </div>
                    </div>

                    <div className="bg-white border border-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
                        <div className="h-11 w-11 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                            <AlertTriangle className="h-6 w-6 text-[#F5A623]" />
                        </div>
                        <div>
                            <p className="font-display text-2xl font-black text-foreground">{conditionalCount}</p>
                            <p className="text-xs font-bold text-muted-foreground">Action Required</p>
                        </div>
                    </div>

                    <div className="bg-white border border-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
                        <div className="h-11 w-11 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
                            <XCircle className="h-6 w-6 text-rose-600" />
                        </div>
                        <div>
                            <p className="font-display text-2xl font-black text-foreground">{rejectedCount}</p>
                            <p className="text-xs font-bold text-muted-foreground">Not Eligible</p>
                        </div>
                    </div>
                </div>

                {/* FILTER CONTROL BAR */}
                <div className="bg-white border border-border/80 rounded-2xl p-5 mb-8 shadow-xs space-y-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0F6B73]" />
                            <Input 
                                placeholder={t('schemes.search')} 
                                value={searchQuery} 
                                onChange={(e) => setSearchQuery(e.target.value)} 
                                className="pl-10 h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                            />
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                                <Filter className="h-3.5 w-3.5 text-[#0F6B73]" /> Category:
                            </span>
                            {categories.map((cat) => (
                                <Button 
                                    key={cat} 
                                    variant={selectedCategory === cat ? 'default' : 'outline'} 
                                    size="sm" 
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`h-9 px-3.5 text-xs font-bold rounded-xl transition-all ${
                                        selectedCategory === cat
                                            ? 'bg-[#0F6B73] hover:bg-[#0C585F] text-white'
                                            : 'border-border bg-white text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    {cat === 'All' ? t('schemes.all') : tr(cat)}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-border/60 flex-wrap">
                        <span className="text-xs font-bold text-muted-foreground mr-1">Eligibility Status:</span>
                        {statuses.map((status) => (
                            <button 
                                key={status} 
                                onClick={() => setSelectedStatus(status)}
                                className={`px-3 py-1 rounded-full text-xs font-extrabold border transition-all ${
                                    selectedStatus === status
                                        ? 'bg-[#0F6B73] text-white border-[#0F6B73] shadow-2xs'
                                        : 'bg-[#FAFBFC] text-muted-foreground border-border hover:text-foreground'
                                }`}
                            >
                                {status === 'All' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* SCHEME GRID */}
                {filteredSchemes.length > 0 ? (
                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredSchemes.map((scheme) => (
                            <SchemeCard 
                                key={scheme.id || scheme._id} 
                                scheme={scheme} 
                                onViewDetails={setSelectedScheme}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="p-12 text-center bg-white border border-border/80 rounded-3xl space-y-3">
                        <FileText className="h-10 w-10 text-muted-foreground mx-auto" />
                        <h3 className="font-display font-bold text-lg text-foreground">No Schemes Found</h3>
                        <p className="text-xs text-muted-foreground font-medium max-w-sm mx-auto">
                            Try adjusting your search query or filters to discover other available government schemes.
                        </p>
                    </div>
                )}

                {/* SCHEME DETAIL MODAL */}
                {selectedScheme && (
                    <SchemeDetailModal 
                        scheme={selectedScheme} 
                        open={!!selectedScheme}
                        isOpen={!!selectedScheme} 
                        onClose={() => setSelectedScheme(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
