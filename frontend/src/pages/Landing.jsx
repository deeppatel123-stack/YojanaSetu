import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Search,
    FileCheck,
    ClipboardList,
    ArrowRight,
    Users,
    FileX,
    Clock,
    CheckCircle2,
    Sparkles,
    Star,
    GraduationCap,
    Wheat,
    Shield,
    Bot,
    UserCheck,
    Zap,
    LayoutDashboard,
    Bell,
    BookOpen,
    Sprout,
    Building2,
    Check
} from 'lucide-react';

// Static Flat Vector Graphic Component for Right Side Hero (No continuous loops, no moving objects)
function HeroIllustration() {
    return (
        <div className="w-full max-w-lg mx-auto bg-white border border-border rounded-3xl shadow-sm p-6 sm:p-8 space-y-6">
            
            {/* Government Service Emblem Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border/80">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#0F6B73] text-white flex items-center justify-center font-bold text-sm">
                        <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                        <h4 className="font-display font-bold text-sm text-foreground">YojanaSetu Portal</h4>
                        <p className="text-xs text-muted-foreground font-medium">Government Benefits Discovery</p>
                    </div>
                </div>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-full">
                    Verified Digital Service
                </span>
            </div>

            {/* Main Flat Graphic Grid: Student & Farmer Pillars */}
            <div className="grid grid-cols-2 gap-4">
                
                {/* Student Pillar Card */}
                <div className="p-4 rounded-2xl bg-[#FAFBFC] border border-border/70 space-y-3">
                    <div className="h-12 w-12 rounded-xl bg-[#0F6B73]/10 text-[#0F6B73] flex items-center justify-center">
                        <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                        <h5 className="font-display font-bold text-sm text-foreground">Student Welfare</h5>
                        <p className="text-xs text-muted-foreground font-medium mt-0.5">Scholarships & Grants</p>
                    </div>
                    <div className="pt-2 border-t border-border/60 flex items-center gap-1.5 text-[11px] font-bold text-[#0F6B73]">
                        <Check className="h-3.5 w-3.5" />
                        NSP & State Portals
                    </div>
                </div>

                {/* Farmer Pillar Card */}
                <div className="p-4 rounded-2xl bg-[#FAFBFC] border border-border/70 space-y-3">
                    <div className="h-12 w-12 rounded-xl bg-[#F5A623]/15 text-amber-900 flex items-center justify-center">
                        <Wheat className="h-6 w-6 text-[#F5A623]" />
                    </div>
                    <div>
                        <h5 className="font-display font-bold text-sm text-foreground">Farmer Welfare</h5>
                        <p className="text-xs text-muted-foreground font-medium mt-0.5">Subsidies & Relief</p>
                    </div>
                    <div className="pt-2 border-t border-border/60 flex items-center gap-1.5 text-[11px] font-bold text-amber-900">
                        <Check className="h-3.5 w-3.5 text-[#F5A623]" />
                        PM-KISAN & Agri Support
                    </div>
                </div>

            </div>

            {/* Bottom Direct Benefit Seal */}
            <div className="p-3.5 rounded-2xl bg-[#0F6B73]/5 border border-[#0F6B73]/20 flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-[#0F6B73] text-white flex items-center justify-center shrink-0">
                    <Shield className="h-4 w-4" />
                </div>
                <div className="text-xs">
                    <p className="font-bold text-foreground">Direct Benefit Transfer (DBT) Compatible</p>
                    <p className="text-muted-foreground text-[11px] font-medium">Verified scheme data directly linked to official portals.</p>
                </div>
            </div>

        </div>
    );
}

export default function Landing() {
    const [activeTab, setActiveTab] = useState('all');

    // Category pills for Hero
    const categoryPills = [
        { label: 'Students', icon: GraduationCap, color: 'bg-teal-50 text-[#0F6B73] border-teal-200' },
        { label: 'Farmers', icon: Wheat, color: 'bg-amber-50 text-amber-900 border-amber-200' },
    ];

    // Problem Section Cards
    const studentProblems = [
        {
            title: 'Finding Scholarships',
            desc: 'Dozens of state and central scholarship portals exist, but eligible students miss deadlines due to lack of a unified tracking system.',
            icon: GraduationCap,
            tag: 'Student Challenge'
        },
        {
            title: 'Education Loan Information',
            desc: 'Interest subvention schemes and government loan guarantees are complex to navigate without expert guidance.',
            icon: BookOpen,
            tag: 'Financial Barriers'
        },
        {
            title: 'Application Deadlines',
            desc: 'Short application windows lead to missed grant opportunities every academic year.',
            icon: Clock,
            tag: 'Timing Issues'
        }
    ];

    const farmerProblems = [
        {
            title: 'Subsidy Awareness',
            desc: 'Crores of farmers miss out on seed, fertilizer, and machinery subsidies because scheme details never reach local villages.',
            icon: Wheat,
            tag: 'Farmer Challenge'
        },
        {
            title: 'Agriculture & Crop Assistance',
            desc: 'Unpredictable weather and crop damage relief funds remain uncollected due to missing document guidance.',
            icon: Sprout,
            tag: 'Relief Delays'
        },
        {
            title: 'Complex Eligibility Rules',
            desc: 'Landholding land-record rules and bank linking requirements confuse farmers, forcing reliance on paid agents.',
            icon: FileX,
            tag: 'Middlemen Exploitation'
        }
    ];

    // Solution Section Feature Cards
    const solutionFeatures = [
        {
            icon: Search,
            title: 'Smart Scheme Discovery',
            desc: 'Instantly cross-references your student education level or farmer landholding category with active government schemes.',
            tag: 'Instant Search'
        },
        {
            icon: Bot,
            title: 'AI Eligibility Checker',
            desc: 'Clear, transparent pass/fail decisions detailing exact criteria for scholarship or agricultural grant qualification.',
            tag: '100% Transparent'
        },
        {
            icon: ClipboardList,
            title: 'Document Checklist',
            desc: 'Provides an exact checklist of required certificates (Aadhaar, Marksheets, Land Records) before you apply.',
            tag: 'Zero Rejection'
        },
        {
            icon: FileCheck,
            title: 'Application Tracker',
            desc: 'Step-by-step roadmap guiding you from initial form submission to official bank account disbursement.',
            tag: 'Guided Workflow'
        },
        {
            icon: LayoutDashboard,
            title: 'Personal Dashboard',
            desc: 'A unified portal customized specifically for your profile with saved schemes and status tracking.',
            tag: 'Tailored View'
        },
        {
            icon: Bell,
            title: 'Deadline Reminders',
            desc: 'Timely alerts so you never miss an upcoming scholarship renewal or subsidy application deadline.',
            tag: 'Smart Alerts'
        }
    ];

    // How It Works Steps
    const workflowSteps = [
        {
            step: '01',
            title: 'Create Profile',
            desc: 'Share basic details about your education or farming background in under 2 minutes.',
            icon: Users
        },
        {
            step: '02',
            title: 'AI Matches Schemes',
            desc: 'Our intelligent system identifies active schemes tailored specifically to your profile.',
            icon: Bot
        },
        {
            step: '03',
            title: 'Check Eligibility',
            desc: 'Review clear eligibility scores and inspect required document checklists.',
            icon: FileCheck
        },
        {
            step: '04',
            title: 'Apply Successfully',
            desc: 'Follow step-by-step instructions to claim your scholarship or agricultural benefit.',
            icon: Zap
        }
    ];

    // Testimonials (Students & Farmers ONLY)
    const testimonials = [
        {
            quote: "I discovered a ₹48,000 post-matric scholarship for my engineering degree that I never knew existed. The document checklist made applying on the NSP portal effortless.",
            name: "Priya Sharma",
            location: "Bihar",
            userType: "Student",
            badge: "Verified Student",
            rating: 5,
            benefit: "₹48,000 Scholarship",
            icon: GraduationCap,
            avatarBg: "bg-[#0F6B73] text-white"
        },
        {
            quote: "An agent was asking for ₹2,000 to apply for PM-KISAN. YojanaSetu checked my eligibility for free in 1 minute and guided me directly to PM-KISAN portal.",
            name: "Ramesh Patel",
            location: "Gujarat",
            userType: "Farmer",
            badge: "Verified Farmer",
            rating: 5,
            benefit: "PM-KISAN ₹6,000/yr",
            icon: Wheat,
            avatarBg: "bg-[#F5A623] text-slate-950"
        },
        {
            quote: "Finding agricultural drip irrigation subsidy details was tough in my district. YojanaSetu listed all required land certificates and step-by-step application steps.",
            name: "Suresh Kumar",
            location: "Punjab",
            userType: "Farmer",
            badge: "Verified Farmer",
            rating: 5,
            benefit: "80% Irrigation Subsidy",
            icon: Wheat,
            avatarBg: "bg-emerald-700 text-white"
        },
        {
            quote: "As a B.Sc student, managing tuition fees was hard. The system matched 3 eligible state education grants within seconds after building my profile.",
            name: "Ananya Roy",
            location: "West Bengal",
            userType: "Student",
            badge: "Verified Student",
            rating: 5,
            benefit: "Tuition Fee Waiver",
            icon: GraduationCap,
            avatarBg: "bg-[#0F6B73] text-white"
        }
    ];

    const filteredTestimonials = activeTab === 'all' 
        ? testimonials 
        : testimonials.filter(t => t.userType.toLowerCase() === activeTab.toLowerCase());

    return (
        <div className="flex flex-col min-h-screen bg-[#FAFBFC] font-sans text-foreground">
            
            {/* ======================================================== */}
            {/* HERO SECTION - Clean, Minimal Government Digital Service */}
            {/* ======================================================== */}
            <section className="relative py-12 md:py-20 bg-[#FAFBFC] border-b border-border/80">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                        
                        {/* LEFT HERO CONTENT */}
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="lg:col-span-7 space-y-6 text-left"
                        >
                            {/* Small National Portal Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F6B73]/10 border border-[#0F6B73]/20 text-[#0F6B73] text-xs font-extrabold shadow-2xs">
                                <Shield className="h-3.5 w-3.5 text-[#F5A623]" />
                                <span>National Government Benefits Discovery Portal</span>
                            </div>

                            {/* Category Pills */}
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-muted-foreground mr-1">Exclusively For:</span>
                                {categoryPills.map((pill, i) => {
                                    const IconComp = pill.icon;
                                    return (
                                        <span key={i} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${pill.color}`}>
                                            <IconComp className="h-3.5 w-3.5" />
                                            {pill.label}
                                        </span>
                                    );
                                })}
                            </div>

                            {/* Large Heading */}
                            <h1 className="font-display text-4xl sm:text-5xl font-black text-foreground tracking-tight leading-[1.15]">
                                Government Benefits, <br className="hidden sm:block" />
                                <span className="text-[#0F6B73]">Made Simple.</span>
                            </h1>

                            {/* Short Description */}
                            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl font-medium leading-relaxed">
                                Discover scholarships, education assistance, agricultural subsidies, and farmer welfare schemes in minutes with verified government recommendations.
                            </p>

                            {/* Two CTA Buttons */}
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                                <Link to="/register">
                                    <Button size="lg" className="w-full sm:w-auto h-12 px-7 text-sm font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-sm transition-all gap-2">
                                        Get Started Free
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link to="/dashboard/schemes">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-7 text-sm font-bold border border-border bg-white text-foreground hover:bg-muted rounded-xl transition-all">
                                        Explore Schemes
                                    </Button>
                                </Link>
                            </div>

                            {/* Small Trust Indicators */}
                            <div className="pt-6 border-t border-border/70 grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                                    <CheckCircle2 className="h-4 w-4 text-[#F5A623] shrink-0" />
                                    <span>1000+ Schemes</span>
                                </div>
                                <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                                    <CheckCircle2 className="h-4 w-4 text-[#F5A623] shrink-0" />
                                    <span>Free to Use</span>
                                </div>
                                <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                                    <CheckCircle2 className="h-4 w-4 text-[#F5A623] shrink-0" />
                                    <span>Verified Information</span>
                                </div>
                                <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                                    <CheckCircle2 className="h-4 w-4 text-[#F5A623] shrink-0" />
                                    <span>Secure Platform</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* RIGHT HERO FLAT GRAPHIC (NO FLOATING ELEMENTS, NO CONTINUOUS ANIMATIONS) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="lg:col-span-5"
                        >
                            <HeroIllustration />
                        </motion.div>
                    </div>
                </div>
            </section>


            {/* ======================================================== */}
            {/* PROBLEM SECTION - Clean Cards                            */}
            {/* ======================================================== */}
            <section className="py-16 md:py-20 bg-white border-b border-border/80">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    
                    <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-50 text-rose-700 border border-rose-200 uppercase tracking-wider">
                            <FileX className="h-3.5 w-3.5" />
                            Key Barriers
                        </span>
                        <h2 className="font-display text-3xl font-extrabold text-foreground tracking-tight">
                            Challenges Faced by Students & Farmers
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base font-medium">
                            Millions of citizens fail to receive government assistance due to scattered portals and complex eligibility terms.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Student Track */}
                        <div className="bg-[#FAFBFC] border border-border rounded-3xl p-6 sm:p-8 space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-border">
                                <div className="p-2.5 rounded-xl bg-[#0F6B73] text-white">
                                    <GraduationCap className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-display text-lg font-bold text-foreground">For Students</h3>
                                    <p className="text-xs text-muted-foreground font-semibold">Scholarship & Education Challenges</p>
                                </div>
                            </div>

                            <div className="space-y-3.5">
                                {studentProblems.map((prob, idx) => {
                                    const IconComp = prob.icon;
                                    return (
                                        <div key={idx} className="p-4 rounded-2xl bg-white border border-border shadow-xs space-y-1">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <IconComp className="h-4 w-4 text-[#0F6B73]" />
                                                    <h4 className="font-display font-bold text-xs text-foreground">{prob.title}</h4>
                                                </div>
                                                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                                                    {prob.tag}
                                                </span>
                                            </div>
                                            <p className="text-xs text-muted-foreground font-medium leading-relaxed">{prob.desc}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Farmer Track */}
                        <div className="bg-[#FAFBFC] border border-border rounded-3xl p-6 sm:p-8 space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-border">
                                <div className="p-2.5 rounded-xl bg-[#F5A623] text-slate-950">
                                    <Wheat className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-display text-lg font-bold text-foreground">For Farmers</h3>
                                    <p className="text-xs text-muted-foreground font-semibold">Agricultural Subsidy & Welfare Barriers</p>
                                </div>
                            </div>

                            <div className="space-y-3.5">
                                {farmerProblems.map((prob, idx) => {
                                    const IconComp = prob.icon;
                                    return (
                                        <div key={idx} className="p-4 rounded-2xl bg-white border border-border shadow-xs space-y-1">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <IconComp className="h-4 w-4 text-amber-700" />
                                                    <h4 className="font-display font-bold text-xs text-foreground">{prob.title}</h4>
                                                </div>
                                                <span className="text-[10px] font-bold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                                                    {prob.tag}
                                                </span>
                                            </div>
                                            <p className="text-xs text-muted-foreground font-medium leading-relaxed">{prob.desc}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ======================================================== */}
            {/* SOLUTION SECTION - Clean Feature Cards                   */}
            {/* ======================================================== */}
            <section className="py-16 md:py-20 bg-[#FAFBFC] border-b border-border/80">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    
                    <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#0F6B73]/10 text-[#0F6B73] border border-[#0F6B73]/20 uppercase tracking-wider">
                            <Sparkles className="h-3.5 w-3.5 text-[#F5A623]" />
                            Platform Solutions
                        </span>
                        <h2 className="font-display text-3xl font-extrabold text-foreground tracking-tight">
                            Built Specifically for Students & Farmers
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base font-medium">
                            Intelligent features designed to streamline government scheme discovery and document verification.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {solutionFeatures.map((feat, idx) => {
                            const IconComp = feat.icon;
                            return (
                                <motion.div 
                                    key={idx}
                                    whileHover={{ y: -3 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white border border-border rounded-3xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="h-11 w-11 rounded-xl bg-[#0F6B73] text-white flex items-center justify-center">
                                                <IconComp className="h-5.5 w-5.5" />
                                            </div>
                                            <span className="text-[11px] font-bold text-[#0F6B73] bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                                                {feat.tag}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-base font-bold text-foreground">
                                            {feat.title}
                                        </h3>
                                        
                                        <p className="text-muted-foreground text-xs font-medium leading-relaxed">
                                            {feat.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>


            {/* ======================================================== */}
            {/* HOW IT WORKS - Simple Clean Steps                       */}
            {/* ======================================================== */}
            <section className="py-16 md:py-20 bg-white border-b border-border/80">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    
                    <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-900 border border-amber-200 uppercase tracking-wider">
                            <Zap className="h-3.5 w-3.5 text-[#F5A623]" />
                            How It Works
                        </span>
                        <h2 className="font-display text-3xl font-extrabold text-foreground tracking-tight">
                            Simple 4-Step Process
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base font-medium">
                            Clear, transparent roadmap from initial profile creation to scheme application.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {workflowSteps.map((wf, idx) => {
                            const IconComp = wf.icon;
                            return (
                                <Card key={idx} className="bg-[#FAFBFC] border border-border rounded-3xl p-5 shadow-xs hover:shadow-sm transition-all h-full">
                                    <CardContent className="p-0 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="h-10 w-10 rounded-xl bg-[#0F6B73] text-white flex items-center justify-center">
                                                <IconComp className="h-5 w-5" />
                                            </div>
                                            <span className="font-display text-2xl font-black text-muted-foreground/30">
                                                {wf.step}
                                            </span>
                                        </div>

                                        <div className="space-y-1">
                                            <h3 className="font-display text-sm font-bold text-foreground">
                                                {wf.title}
                                            </h3>
                                            <p className="text-muted-foreground text-xs font-medium leading-relaxed">
                                                {wf.desc}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>


            {/* ======================================================== */}
            {/* TESTIMONIALS - Verified Citizens                         */}
            {/* ======================================================== */}
            <section className="py-16 md:py-20 bg-[#FAFBFC] border-b border-border/80">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    
                    <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-900 border border-amber-200 uppercase tracking-wider">
                            <Star className="h-3.5 w-3.5 fill-[#F5A623] text-[#F5A623]" />
                            User Testimonials
                        </span>
                        <h2 className="font-display text-3xl font-extrabold text-foreground tracking-tight">
                            Loved by Students & Farmers Across India
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base font-medium">
                            Real stories from scholars and farmers who claimed their eligible benefits.
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center justify-center gap-2 mb-10">
                        {['all', 'Student', 'Farmer'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                                    activeTab === tab 
                                        ? 'bg-[#0F6B73] text-white shadow-xs' 
                                        : 'bg-white text-muted-foreground hover:text-foreground border border-border'
                                }`}
                            >
                                {tab === 'all' ? 'All Stories' : `${tab}s`}
                            </button>
                        ))}
                    </div>

                    {/* Testimonials Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                        {filteredTestimonials.map((item, idx) => {
                            const IconComp = item.icon;
                            return (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white border border-border rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1 text-[#F5A623]">
                                                {[...Array(item.rating)].map((_, i) => (
                                                    <Star key={i} className="h-3.5 w-3.5 fill-[#F5A623]" />
                                                ))}
                                            </div>
                                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                                                <UserCheck className="h-3 w-3" />
                                                {item.badge}
                                            </span>
                                        </div>

                                        <p className="text-foreground text-xs sm:text-sm font-medium leading-relaxed italic">
                                            "{item.quote}"
                                        </p>
                                    </div>

                                    <div className="pt-3 border-t border-border/70 flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className={`h-9 w-9 rounded-full font-bold text-xs flex items-center justify-center ${item.avatarBg}`}>
                                                {item.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-display font-bold text-xs text-foreground">{item.name}</h4>
                                                <p className="text-[11px] text-muted-foreground font-medium">{item.location} • <span className="font-bold text-[#0F6B73]">{item.userType}</span></p>
                                            </div>
                                        </div>

                                        <span className="text-[11px] font-bold text-[#0F6B73] bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200 flex items-center gap-1">
                                            <IconComp className="h-3.5 w-3.5" />
                                            {item.benefit}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>


            {/* ======================================================== */}
            {/* FINAL CTA SECTION - Professional Government Banner       */}
            {/* ======================================================== */}
            <section className="py-16 bg-[#0F6B73] text-white relative">
                <div className="container mx-auto px-4 lg:px-8 max-w-4xl text-center space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#F5A623]">
                        <Shield className="h-3.5 w-3.5" />
                        Dedicated Student & Farmer Platform
                    </div>

                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                        Start Discovering Government Benefits Today
                    </h2>

                    <p className="text-teal-100/90 text-sm sm:text-base max-w-xl mx-auto font-medium leading-relaxed">
                        Create your profile and instantly explore scholarships and farmer welfare schemes.
                    </p>

                    <div className="flex justify-center pt-2">
                        <Link to="/register">
                            <Button size="lg" className="h-12 px-8 text-sm font-extrabold bg-[#F5A623] hover:bg-[#E09518] text-slate-950 rounded-xl shadow-md transition-all gap-2">
                                Get Started Free
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
