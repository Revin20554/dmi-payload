"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import {
    ArrowRight, BookOpen, Users, Trophy, Building2, Cpu, Zap, Cog, Radio,
    FlaskConical, Globe, Star, ChevronRight, Calendar, ExternalLink, Target,
    Briefcase, Award, Lightbulb, Shield, type LucideIcon,
} from 'lucide-react';

// ===== Icon map for CMS-driven icons =====
const ICON_MAP: Record<string, LucideIcon> = {
    Target, Award, Lightbulb, Briefcase, FlaskConical, Shield, Users, Globe, Star,
    Trophy, BookOpen, Building2, Calendar,
};

// ===== Static defaults (used when no CMS data is available) =====
const DEFAULT_STATS = [
    { label: "University Rank", value: "55", suffix: "th", icon: Trophy, color: "from-yellow-400 to-amber-500" },
    { label: "Graduated Students", value: "3000", suffix: "+", icon: Users, color: "from-blue-500 to-indigo-600" },
    { label: "Expert Faculty", value: "70", suffix: "+", icon: BookOpen, color: "from-emerald-500 to-teal-600" },
    { label: "Departments", value: "6", suffix: "", icon: Building2, color: "from-purple-500 to-violet-600" },
];

const STATIC_DEPARTMENTS = [
    { name: "Computer Science & Engineering", slug: "cse", short: "CSE", icon: Cpu, seats: 120, desc: "AI, Machine Learning, Data Structures, Cloud Computing, Software Engineering", color: "from-blue-600 to-indigo-700", light: "bg-blue-50 text-blue-600" },
    { name: "Information Technology", slug: "it", short: "IT", icon: Globe, seats: 60, desc: "Cybersecurity, Cloud Platforms, Network Engineering, Web Technologies", color: "from-cyan-600 to-blue-600", light: "bg-cyan-50 text-cyan-600" },
    { name: "Artificial Intelligence & Data Science", slug: "aids", short: "AI&DS", icon: FlaskConical, seats: 60, desc: "Deep Learning, Neural Networks, Big Data Analytics, Computer Vision", color: "from-violet-600 to-purple-700", light: "bg-violet-50 text-violet-600" },
    { name: "Electronics & Communication", slug: "ece", short: "ECE", icon: Radio, seats: 60, desc: "VLSI Design, IoT Systems, Embedded Systems, Signal Processing", color: "from-orange-500 to-rose-600", light: "bg-orange-50 text-orange-600" },
    { name: "Electrical & Electronics", slug: "eee", short: "EEE", icon: Zap, seats: 60, desc: "Power Systems, Renewable Energy, Smart Grids, Electric Vehicles", color: "from-emerald-600 to-green-700", light: "bg-emerald-50 text-emerald-600" },
    { name: "Mechanical Engineering", slug: "mech", short: "MECH", icon: Cog, seats: 60, desc: "Robotics, Thermodynamics, CAD/CAM, Manufacturing Technology", color: "from-slate-600 to-gray-800", light: "bg-slate-100 text-slate-700" },
];

const DEFAULT_NEWS = [
    { date: "Feb 10–15, 2025", title: "Anna University Sponsored FDP", category: "Academic", tag: "FDP" },
    { date: "Jan 27–Feb 1, 2025", title: "ATAL Online FDP — AI in Blockchain", category: "Research", tag: "ATAL" },
    { date: "Jan 2026", title: "Uzhavanin Oosai: Pongal Celebration 2026", category: "Cultural", tag: "Event" },
    { date: "2026", title: "State Level Symposium — Technova 2026", category: "Technical", tag: "Symposium" },
    { date: "Sept 2024", title: "Garuda India Hackathon — Drone Tech", category: "Innovation", tag: "Hackathon" },
    { date: "2024", title: "First National Grand Research Competition — Award ₹1.75L", category: "Research", tag: "Award" },
];

const DEFAULT_RECRUITERS = ["Tech Mahindra", "Wipro", "APTIV", "SANMINA-SCI", "LEADPRO", "GESTAMP", "Amphenol", "SPIDERS", "KODNEST", "FacePrep", "BSA Corp", "JSE Engineering"];

const DEFAULT_WHY_CHOOSE = [
    { icon: Target, title: "AICTE Approved", desc: "Approved by All India Council for Technical Education, New Delhi" },
    { icon: Award, title: "Anna University Affiliated", desc: "Affiliated to Anna University — Tamil Nadu's premier technical university" },
    { icon: Lightbulb, title: "Centre of Excellence", desc: "Collaboration with Garuda Aerospace for Drone Technology COE" },
    { icon: Briefcase, title: "Strong Placements", desc: "100+ companies visit campus, students placed in top MNCs" },
    { icon: FlaskConical, title: "Funded Research", desc: "₹20L+ in funded projects from AICTE, TNSCST, Anna University" },
    { icon: Shield, title: "Safe Campus", desc: "Comprehensive anti-ragging, grievance, and ICC committees" },
];

// ===== Sub-components =====
function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
    return (
        <span className="tabular-nums font-black">
            {value}{suffix}
        </span>
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function HomeLayout({ cmsData }: { cmsData?: any }) {
    const statsRef = useRef(null);
    const deptRef = useRef(null);
    const newsRef = useRef(null);
    const whyRef = useRef(null);
    const placementRef = useRef(null);
    const statsInView = useInView(statsRef, { once: true, margin: "-80px" });
    const deptInView = useInView(deptRef, { once: true, margin: "-80px" });
    const newsInView = useInView(newsRef, { once: true, margin: "-80px" });
    const whyInView = useInView(whyRef, { once: true, margin: "-80px" });
    const placementInView = useInView(placementRef, { once: true, margin: "-80px" });

    // ── Merge CMS data with defaults ────────────────────────────────
    const STATS = (cmsData?.stats && cmsData.stats.length > 0)
        ? cmsData.stats.map((s: { label: string; value: string; suffix?: string; color?: string }, i: number) => ({
            label: s.label,
            value: s.value,
            suffix: s.suffix ?? '',
            icon: DEFAULT_STATS[i]?.icon ?? Trophy,
            color: s.color || DEFAULT_STATS[i]?.color || 'from-blue-500 to-indigo-600',
        }))
        : DEFAULT_STATS;

    const RECRUITERS = (cmsData?.recruiters && cmsData.recruiters.length > 0)
        ? cmsData.recruiters.map((r: { name: string }) => r.name)
        : DEFAULT_RECRUITERS;

    const WHY_CHOOSE = (cmsData?.whyChoose && cmsData.whyChoose.length > 0)
        ? cmsData.whyChoose.map((w: { title: string; desc: string; icon?: string }) => ({
            icon: (w.icon && ICON_MAP[w.icon]) ? ICON_MAP[w.icon] : Shield,
            title: w.title,
            desc: w.desc,
        }))
        : DEFAULT_WHY_CHOOSE;

    const about = cmsData?.about || {};
    const vision = cmsData?.vision || {};
    const research = cmsData?.research || {};
    const ctaSection = cmsData?.cta || {};

    // About section images
    const aboutImages = (about.images && about.images.length >= 4)
        ? about.images.map((img: { label?: string; image?: { url?: string }; imageUrl?: string }) => ({
            label: img.label || '',
            src: (img.image && typeof img.image === 'object' && img.image.url)
                ? img.image.url
                : (img.imageUrl || ''),
        }))
        : [
            { label: 'CAMPUS', src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop' },
            { label: 'STUDENTS', src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop' },
            { label: 'LABS', src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop' },
            { label: 'RESEARCH', src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop' },
        ];

    const missionPoints: string[] = (vision.missionPoints && vision.missionPoints.length > 0)
        ? vision.missionPoints.map((p: { point: string }) => p.point)
        : [
            'Equip students with skills for thriving careers through comprehensive education',
            'Cultivate values of self-discipline and integrity in rural learners',
            'Train professionals to be entrepreneurs and employment generators',
        ];

    const researchStats = (research.stats && research.stats.length > 0)
        ? research.stats
        : [
            { num: "20+", label: "Funded Projects", sub: "from AICTE, TNSCST & more" },
            { num: "₹13L+", label: "Grants Received", sub: "in current academic year" },
            { num: "2", label: "Centres of Excellence", sub: "Drone Tech & Oracle RPA" },
            { num: "10+", label: "Industry MoUs", sub: "across all departments" },
        ];

    return (
        <div>

            {/* ── Stats Banner ─────────────────────────────────── */}
            <section ref={statsRef} className="relative z-20 -mt-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={statsInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.35 }}
                    className="bg-white rounded-[2rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] border border-slate-100 p-6 sm:p-8"
                >
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {STATS.map((stat: typeof DEFAULT_STATS[0], idx: number) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="flex flex-col items-center py-4 relative group cursor-default"
                                >
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon size={24} className="text-white" />
                                    </div>
                                    <div className="text-3xl sm:text-4xl text-slate-900 mb-1">
                                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <span className="text-slate-500 text-xs sm:text-sm font-medium text-center">{stat.label}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </section>

            {/* ── About Overview ────────────────────────────────── */}
            <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                            </span>
                            {about.badge || 'Established 2009 · Kanyakumari, Tamil Nadu'}
                        </div>
                        <h2 className="text-4xl sm:text-5xl xl:text-6xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tighter">
                            Shaping <span className="gradient-text">{about.title ? about.title.replace('Shaping ', '').split(' of ')[0] : 'Engineers'}</span>{about.title ? ' of ' + (about.title.split(' of ')[1] || 'Tomorrow') : ' of Tomorrow'}
                        </h2>
                        <p className="text-lg text-slate-600 mb-5 leading-relaxed">
                            {about.text1 || 'DMI Engineering College (DMIEC), a Christian minority technical institution, is approved by AICTE, New Delhi and affiliated to Anna University, Chennai. Established by Rev. Fr. Dr. J.E. Arul Raj, DMIEC is promoted by the Sisters of DMI.'}
                        </p>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            {about.text2 || 'Our mission is to equip rural students with the skills and knowledge needed for thriving careers through comprehensive education, while cultivating values of self-discipline and integrity.'}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/about" className="group inline-flex items-center gap-2 bg-slate-900 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-blue-700 transition-all shadow-lg hover:-translate-y-0.5">
                                Our Story <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/admissions" className="inline-flex items-center gap-2 border-2 border-slate-200 text-slate-700 font-semibold px-7 py-3.5 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all">
                                Admissions {about.admissionsYear || '2025'}
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-2 gap-3 sm:gap-4"
                    >
                        <div className="space-y-3 sm:space-y-4 pt-8">
                            <div className="relative rounded-[1.5rem] overflow-hidden h-44 sm:h-52 shadow-xl group">
                                <img src={aboutImages[0].src} alt={aboutImages[0].label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-3 left-3 text-white text-xs font-bold">{aboutImages[0].label}</div>
                            </div>
                            <div className="relative rounded-[1.5rem] overflow-hidden h-56 sm:h-64 shadow-xl group">
                                <img src={aboutImages[1].src} alt={aboutImages[1].label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-3 left-3 text-white text-xs font-bold">{aboutImages[1].label}</div>
                            </div>
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                            <div className="relative rounded-[1.5rem] overflow-hidden h-56 sm:h-64 shadow-xl group">
                                <img src={aboutImages[2].src} alt={aboutImages[2].label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-3 left-3 text-white text-xs font-bold">{aboutImages[2].label}</div>
                            </div>
                            <div className="relative rounded-[1.5rem] overflow-hidden h-44 sm:h-52 shadow-xl group">
                                <img src={aboutImages[3].src} alt={aboutImages[3].label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-3 left-3 text-white text-xs font-bold">{aboutImages[3].label}</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Vision & Mission Banner ────────────────────────── */}
            <section className="relative py-20 sm:py-28 my-8 mx-4 sm:mx-6 lg:mx-8 rounded-[2.5rem] overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.15),_transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(250,204,21,0.08),_transparent_60%)]" />
                <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 grid md:grid-cols-2 gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="text-yellow-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Vision</div>
                        <h3 className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight">
                            {vision.visionTitle || 'A Premier Technical Education Hub'}
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            {vision.visionText || 'To elevate our institution into a premier technical education hub, empowering rural students with cutting-edge knowledge, while instilling disciplined living.'}
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="md:border-l md:border-white/10 md:pl-12 lg:pl-20"
                    >
                        <div className="text-blue-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Mission</div>
                        <h3 className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight">
                            {vision.missionTitle || 'Empowering Through Education'}
                        </h3>
                        <ul className="space-y-3 text-gray-400">
                            {missionPoints.map((point: string, i: number) => (
                                <li key={i} className="flex items-start gap-3">
                                    <ChevronRight size={18} className="text-blue-400 mt-0.5 flex-shrink-0" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* ── Departments Grid ──────────────────────────────── */}
            <section ref={deptRef} className="py-20 sm:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
                        <div>
                            <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-3">Academic Programs</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tighter">Choose Your Future</h2>
                        </div>
                        <Link href="/departments" className="group flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors text-sm">
                            View All Departments <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {STATIC_DEPARTMENTS.map((dept, idx) => {
                            const Icon = dept.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={deptInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.08, duration: 0.6 }}
                                >
                                    <Link href={`/departments/${dept.slug}`} className="block group h-full">
                                        <div className="relative h-full bg-white border border-slate-100 rounded-[1.5rem] p-7 overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${dept.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                            <div className="relative z-10">
                                                <div className={`w-14 h-14 rounded-2xl ${dept.light} group-hover:bg-white/20 flex items-center justify-center mb-6 transition-colors duration-500 shadow-sm`}>
                                                    <Icon size={26} className="group-hover:text-white transition-colors duration-500" />
                                                </div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <span className="text-xs font-black tracking-widest text-slate-400 group-hover:text-white/70 transition-colors uppercase">{dept.short}</span>
                                                    <span className="text-xs font-medium text-slate-300 group-hover:text-white/50">· {dept.seats} seats</span>
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 group-hover:text-white mb-3 leading-tight transition-colors duration-300">{dept.name}</h3>
                                                <p className="text-slate-500 group-hover:text-white/80 text-sm leading-relaxed transition-colors duration-300">{dept.desc}</p>
                                                <div className="mt-8 flex justify-end">
                                                    <div className="w-9 h-9 rounded-full border border-slate-200 group-hover:border-white/30 group-hover:bg-white/20 flex items-center justify-center transition-all duration-300">
                                                        <ArrowRight size={16} className="text-slate-400 group-hover:text-white group-hover:-rotate-45 transition-all duration-300" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── Why Choose DMIEC ──────────────────────────────── */}
            <section ref={whyRef} className="py-20 sm:py-28 bg-gradient-to-br from-slate-50 to-blue-50/30 mx-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={whyInView ? { opacity: 1, y: 0 } : {}}
                        className="text-center mb-16"
                    >
                        <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-3">Why Choose Us</p>
                        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tighter">Built for Excellence</h2>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {WHY_CHOOSE.map((item: { icon: LucideIcon; title: string; desc: string }, idx: number) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={whyInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center mb-5 transition-colors duration-300">
                                        <Icon size={22} className="text-blue-600 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── Placement Marquee ──────────────────────────────── */}
            <section ref={placementRef} className="py-16 sm:py-20 overflow-hidden bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={placementInView ? { opacity: 1 } : {}}
                    >
                        <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-2">Our Recruiters</p>
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter">Top Companies Hire From Us</h2>
                    </motion.div>
                </div>
                <div className="relative">
                    <div className="flex animate-marquee whitespace-nowrap gap-6 py-2">
                        {[...RECRUITERS, ...RECRUITERS].map((company: string, idx: number) => (
                            <div key={idx} className="inline-flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-full px-6 py-3 flex-shrink-0">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="font-semibold text-slate-700 text-sm whitespace-nowrap">{company}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="text-center mt-10">
                    <Link href="/placements" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 text-sm group">
                        View All Placement Records <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* ── News & Events ─────────────────────────────────── */}
            <section ref={newsRef} className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
                    <div>
                        <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-3">Stay Updated</p>
                        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tighter">News & Events</h2>
                    </div>
                    <Link href="/campus-life" className="group flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors text-sm">
                        All Events <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {DEFAULT_NEWS.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={newsInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: idx * 0.08 }}
                            className="group bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 text-blue-600">{item.tag}</span>
                                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                                    <Calendar size={12} />
                                    {item.date}
                                </div>
                            </div>
                            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-2">{item.title}</h3>
                            <p className="text-slate-400 text-sm">{item.category}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── Research Highlight ────────────────────────────── */}
            <section className="relative py-20 sm:py-28 mx-4 sm:mx-6 lg:mx-8 mb-8 rounded-[2.5rem] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(255,255,255,0.1),_transparent_50%)]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 text-blue-200 text-sm font-bold tracking-widest uppercase mb-6">
                                <Star size={14} fill="currentColor" /> Research & Innovation
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
                                {research.title || 'Excellent Research at DMIEC'}
                            </h2>
                            <p className="text-blue-100 text-lg leading-relaxed mb-8">
                                {research.text || 'We seamlessly integrate teaching and research to benefit our student community. Our institution is committed to fostering innovation through our dedicated R&D unit and Centre of Excellence in Drone Technology.'}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/research" className="group flex items-center gap-2 bg-white text-blue-700 font-bold px-7 py-3.5 rounded-full hover:bg-yellow-400 hover:text-black transition-all">
                                    Explore Research <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link href="/research#funded" className="flex items-center gap-2 border-2 border-white/30 text-white font-semibold px-7 py-3.5 rounded-full hover:border-white transition-all">
                                    Funded Projects <ExternalLink size={15} />
                                </Link>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {researchStats.map((stat: { num: string; label: string; sub: string }, idx: number) => (
                                <div key={idx} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5">
                                    <div className="text-3xl font-black text-white mb-1">{stat.num}</div>
                                    <div className="text-blue-100 font-semibold text-sm mb-1">{stat.label}</div>
                                    <div className="text-blue-300 text-xs">{stat.sub}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ────────────────────────────────────── */}
            <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm font-semibold mb-8">
                        {ctaSection.badge || '🎓 Admissions Open 2025-26'}
                    </div>
                    <h2 className="text-4xl sm:text-5xl xl:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
                        {ctaSection.title || 'Ready to Start Your Engineering Journey?'}
                    </h2>
                    <p className="text-xl text-slate-500 mb-10 leading-relaxed">
                        {ctaSection.text || 'Join thousands of students who found their path at DMI Engineering College. AICTE approved, Anna University affiliated — your future starts here.'}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/admissions" className="group inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold px-10 py-4 rounded-full shadow-xl hover:shadow-yellow-300/40 hover:-translate-y-1 transition-all text-lg">
                            {ctaSection.primaryBtn || 'Apply for 2025-26'}
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link href="/contact" className="inline-flex items-center gap-3 bg-slate-900 text-white font-bold px-10 py-4 rounded-full hover:bg-black transition-all text-lg">
                            Contact Admissions
                        </Link>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
