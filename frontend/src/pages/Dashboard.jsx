import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSchemes } from '@/contexts/SchemeContext';
import { useProfile } from '@/contexts/ProfileContext';
import { 
    FileText, 
    ClipboardList, 
    Bell, 
    CheckCircle2, 
    AlertTriangle, 
    ArrowRight, 
    GraduationCap, 
    Wheat, 
    User, 
    Sparkles,
    Search,
    BookOpen,
    Sprout,
    Shield,
    Clock,
    UserCheck,
    Check
} from 'lucide-react';

export default function Dashboard() {
    const { user } = useAuth();
    const { t, tr } = useLanguage();
    const { getSchemesByRole } = useSchemes();
    const { isProfileComplete } = useProfile();
    const userRole = user?.role || 'student';
    const isStudent = userRole === 'student';
    const schemes = getSchemesByRole(userRole);
    
    const eligibleSchemes = schemes.filter(s => s.status === 'eligible');
    const conditionalSchemes = schemes.filter(s => s.status === 'conditional');
    const eligibleCount = eligibleSchemes.length;
    const conditionalCount = conditionalSchemes.length;
    const completionPercent = isProfileComplete ? 100 : 30;

    const RoleIcon = isStudent ? GraduationCap : Wheat;

    // Stat Cards Configuration
    const stats = [
        {
            title: 'Eligible Schemes',
            value: eligibleCount,
            icon: CheckCircle2,
            link: '/dashboard/schemes',
            badge: '100% Match',
            badgeStyle: 'bg-emerald-50 text-emerald-800 border-emerald-200',
            iconStyle: 'bg-emerald-100 text-emerald-800'
        },
        {
            title: 'Conditional Schemes',
            value: conditionalCount,
            icon: AlertTriangle,
            link: '/dashboard/schemes',
            badge: 'Action Needed',
            badgeStyle: 'bg-amber-50 text-amber-900 border-amber-200',
            iconStyle: 'bg-amber-100 text-amber-900'
        },
        {
            title: 'Pending Actions',
            value: isProfileComplete ? 1 : 3,
            icon: ClipboardList,
            link: '/dashboard/action-plan',
            badge: 'Step-by-step',
            badgeStyle: 'bg-teal-50 text-[#0F6B73] border-teal-200',
            iconStyle: 'bg-[#0F6B73]/10 text-[#0F6B73]'
        },
        {
            title: 'Reminders & Alerts',
            value: 2,
            icon: Bell,
            link: '/dashboard/reminders',
            badge: 'Active Alerts',
            badgeStyle: 'bg-indigo-50 text-indigo-800 border-indigo-200',
            iconStyle: 'bg-indigo-100 text-indigo-800'
        },
    ];

    const quickActions = [
        {
            title: isStudent ? 'Discover Scholarships' : 'Agricultural Subsidies',
            desc: isStudent ? 'Explore NSP & State Tuition Waivers' : 'Find PM-KISAN & Machinery Subsidies',
            icon: isStudent ? BookOpen : Sprout,
            link: '/dashboard/schemes',
            color: 'border-l-4 border-l-[#0F6B73]'
        },
        {
            title: 'Complete Profile',
            desc: isStudent ? 'Add Marks & College Details' : 'Add Land & Crop Information',
            icon: User,
            link: '/dashboard/profile',
            color: 'border-l-4 border-l-[#F5A623]'
        },
        {
            title: 'Action Plan',
            desc: 'View Application Requirements',
            icon: ClipboardList,
            link: '/dashboard/action-plan',
            color: 'border-l-4 border-l-teal-600'
        },
        {
            title: 'Reminders',
            desc: 'Check Upcoming Deadlines',
            icon: Bell,
            link: '/dashboard/reminders',
            color: 'border-l-4 border-l-indigo-600'
        }
    ];

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl font-sans">
                
                {/* TOP PAGE HEADER BAR */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${isStudent ? 'bg-teal-50 text-[#0F6B73] border-teal-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                <RoleIcon className="h-3.5 w-3.5" />
                                <span className="capitalize">{userRole} Portal</span>
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            {isStudent
                                ? 'Track your scholarship eligibility, NSP applications, and tuition fee waivers.'
                                : 'Track your agricultural subsidies, PM-KISAN status, and crop assistance.'}
                        </p>
                    </div>

                    <Link to="/dashboard/schemes" className="shrink-0">
                        <Button className="h-11 px-6 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs gap-2">
                            <Search className="h-4 w-4" />
                            Discover Schemes
                        </Button>
                    </Link>
                </div>

                {/* PROFILE COMPLETION BANNER (If profile not complete) */}
                {!isProfileComplete && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-[#F5A623] text-slate-950 shrink-0">
                                <User className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="font-display font-bold text-sm text-amber-950">Complete Your Profile ({completionPercent}%)</h3>
                                <p className="text-xs text-amber-900/80 font-medium mt-0.5">
                                    {isStudent
                                        ? 'Add your course, marks, and state to unlock accurate scholarship matches.'
                                        : 'Add your landholding size, district, and crop details to unlock subsidy matches.'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
                            <div className="w-24 bg-amber-200 rounded-full h-2">
                                <div className="bg-[#F5A623] h-2 rounded-full" style={{ width: `${completionPercent}%` }} />
                            </div>
                            <Link to="/dashboard/profile">
                                <Button size="sm" className="h-9 px-4 text-xs font-extrabold bg-amber-900 text-white hover:bg-amber-950 rounded-xl">
                                    Complete Profile
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                )}

                {/* STATS CARDS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    {stats.map((stat, idx) => {
                        const IconComp = stat.icon;
                        return (
                            <Link key={idx} to={stat.link} className="block group">
                                <Card className="bg-white border border-border/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between">
                                    <CardContent className="p-0 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.iconStyle}`}>
                                                <IconComp className="h-5.5 w-5.5" />
                                            </div>
                                            <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${stat.badgeStyle}`}>
                                                {stat.badge}
                                            </span>
                                        </div>

                                        <div>
                                            <p className="font-display text-3xl font-black text-foreground">{stat.value}</p>
                                            <p className="text-xs font-bold text-muted-foreground mt-0.5">{stat.title}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>

                {/* TWO COLUMN WORKSPACE SECTION */}
                <div className="grid lg:grid-cols-12 gap-8">
                    
                    {/* LEFT COLUMN: Recommended Schemes (~65%) */}
                    <div className="lg:col-span-8 space-y-6">
                        <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs">
                            <CardHeader className="p-0 pb-4 border-b border-border/70 flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="font-display text-lg font-black text-foreground">
                                        Recommended Schemes for You
                                    </CardTitle>
                                    <p className="text-xs text-muted-foreground font-medium mt-0.5">
                                        Based on your {isStudent ? 'education level & category' : 'landholding & crop details'}
                                    </p>
                                </div>
                                <Link to="/dashboard/schemes">
                                    <Button variant="outline" size="sm" className="h-8 text-xs font-bold border-border rounded-xl">
                                        View All
                                    </Button>
                                </Link>
                            </CardHeader>

                            <CardContent className="p-0 pt-4 space-y-3.5">
                                {schemes.slice(0, 4).map((scheme) => {
                                    const isEligible = scheme.status === 'eligible';
                                    return (
                                        <div key={scheme.id || scheme._id} className="p-4 rounded-xl border border-border/80 bg-[#FAFBFC] hover:bg-white hover:border-[#0F6B73]/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${isEligible ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-200'}`}>
                                                        {isEligible ? 'Eligible' : 'Conditional'}
                                                    </span>
                                                    <span className="text-xs font-extrabold text-[#0F6B73]">
                                                        {scheme.benefitAmount || 'Financial Support'}
                                                    </span>
                                                </div>
                                                <h4 className="font-display font-bold text-sm text-foreground">{tr(scheme.name)}</h4>
                                                <p className="text-xs text-muted-foreground font-medium line-clamp-1">{tr(scheme.shortDescription)}</p>
                                            </div>

                                            <Link to="/dashboard/schemes" className="shrink-0">
                                                <Button size="sm" variant={isEligible ? "default" : "outline"} className={`h-9 px-4 text-xs font-extrabold rounded-xl ${isEligible ? 'bg-[#0F6B73] hover:bg-[#0C585F] text-white' : 'border-border'}`}>
                                                    Apply Details
                                                </Button>
                                            </Link>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    </div>

                    {/* RIGHT COLUMN: Quick Actions & Pending Tasks (~35%) */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Quick Actions Card */}
                        <Card className="bg-white border border-border/80 rounded-2xl p-6 shadow-xs space-y-4">
                            <CardHeader className="p-0 pb-2">
                                <CardTitle className="font-display text-base font-extrabold text-foreground">
                                    Quick Actions
                                </CardTitle>
                            </CardHeader>

                            <div className="space-y-3">
                                {quickActions.map((qa, idx) => {
                                    const IconComp = qa.icon;
                                    return (
                                        <Link key={idx} to={qa.link} className="block">
                                            <div className={`p-3.5 rounded-xl bg-[#FAFBFC] hover:bg-white border border-border/80 hover:shadow-xs transition-all flex items-center gap-3 ${qa.color}`}>
                                                <div className="p-2 rounded-lg bg-white border border-border text-[#0F6B73] shrink-0">
                                                    <IconComp className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <h5 className="font-display font-bold text-xs text-foreground">{qa.title}</h5>
                                                    <p className="text-[11px] text-muted-foreground font-medium">{qa.desc}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </Card>

                        {/* Verified Guarantee Box */}
                        <div className="p-5 rounded-2xl bg-[#0F6B73]/5 border border-[#0F6B73]/20 space-y-2">
                            <div className="flex items-center gap-2 text-[#0F6B73]">
                                <Shield className="h-4 w-4" />
                                <span className="font-display font-bold text-xs">Direct Benefit Transfer</span>
                            </div>
                            <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                                All matched schemes are verified against central NSP & PM-KISAN databases. No middleman charges required.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </DashboardLayout>
    );
}
