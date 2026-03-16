"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Quote, GraduationCap, Target, Heart, Users, Star, CheckCircle, type LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = { GraduationCap, Target, Heart, Users, Star, ArrowRight };

const DEFAULT_TIMELINE = [
    { year: "1984", event: "DMI Foundation established by Rev. Dr. Fr. J.E. Arulraj" },
    { year: "2009", event: "DMI Engineering College founded, approved by AICTE" },
    { year: "2010", event: "First batch of students enrolled, Anna University affiliation" },
    { year: "2015", event: "State-of-the-art labs and research facilities inaugurated" },
    { year: "2020", event: "Centre of Excellence in Drone Technology established" },
    { year: "2024", event: "ATAL FDP, Garuda Aerospace MoU, and Oracle RPA COE" },
];

const DEFAULT_VALUES = [
    { icon: GraduationCap, title: "Academic Excellence", desc: "Comprehensive education that combines rigorous theory with hands-on practical training" },
    { icon: Target, title: "Industry Readiness", desc: "Curriculum aligned with industry needs, updated with latest technological advancements" },
    { icon: Heart, title: "Values & Integrity", desc: "Cultivating self-discipline, integrity, and ethical professional conduct" },
    { icon: Users, title: "Community Impact", desc: "Empowering rural students to become entrepreneurs and employment generators" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function AboutPageContent({ cmsData }: { cmsData?: any }) {
    const d = cmsData || {};
    const foundation = d.foundation || {};
    const pm = d.principalMessage || {};
    const vision = d.vision || {};
    const timeline = (d.timeline && d.timeline.length > 0) ? d.timeline : DEFAULT_TIMELINE;
    const values = (d.values && d.values.length > 0)
        ? d.values.map((v: { title: string; desc: string; icon?: string }) => ({
            icon: (v.icon && ICON_MAP[v.icon]) ? ICON_MAP[v.icon] : GraduationCap,
            title: v.title,
            desc: v.desc,
        }))
        : DEFAULT_VALUES;

    const missionPoints: string[] = (vision.missionPoints && vision.missionPoints.length > 0)
        ? vision.missionPoints.map((p: { point: string }) => p.point)
        : [
            'Equip students with skills for thriving careers through comprehensive education',
            'Equip rural learners with latest technical knowledge and cultivate values of self-discipline',
            'Train professionals to be entrepreneurs and employment generators',
        ];

    const bannerSrc = (d.bannerImage && typeof d.bannerImage === 'object' && d.bannerImage.url)
        ? d.bannerImage.url
        : (d.bannerImageUrl || 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop');

    return (
        <div className="pt-32 bg-white">

            {/* Hero */}
            <section className="relative overflow-hidden pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold mb-6">
                        <Star size={14} fill="currentColor" /> Est. 2009 · Kanyakumari, Tamil Nadu
                    </div>
                    <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black text-slate-900 tracking-tighter mb-6 leading-[1.1]">
                        About <span className="gradient-text">DMI Engineering</span> College
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                        A Christian minority technical institution approved by AICTE, New Delhi and affiliated to Anna University, Chennai — shaping engineers who change the world.
                    </p>
                </motion.div>
            </section>

            {/* Image Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                <div className="relative rounded-[2.5rem] overflow-hidden h-64 sm:h-96 lg:h-[480px]">
                    <img
                        src={bannerSrc}
                        alt="DMI Engineering College Campus"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent" />
                    <div className="absolute inset-0 flex items-center px-10 sm:px-16">
                        <div className="max-w-lg">
                            <div className="text-yellow-400 text-sm font-bold tracking-widest uppercase mb-3">DMIEC</div>
                            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                                {d.bannerTitle || 'A Legacy of Excellence Since 2009'}
                            </h2>
                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                {d.bannerSubtitle || 'Promoted by the Sisters of DMI (Daughters of Mary Immaculate) — building futures through quality technical education.'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Content */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-6">
                            {foundation.title || 'Our Foundation'}
                        </h2>
                        <div className="space-y-5 text-slate-600 leading-relaxed">
                            <p>{foundation.text1 || 'DMI Engineering College (DMIEC), a Christian minority technical institution, is approved by the All India Council for Technical Education (AICTE), New Delhi, and affiliated with Anna University, Chennai.'}</p>
                            <p>{foundation.text2 || 'Established in 2009 by Rev. Fr. Dr. J.E. Arul Raj, the college is promoted and managed by the Sisters of DMI (Daughters of Mary Immaculate) and the fathers of MMI (Missionaries of Mary Immaculate) of the Catholic Church, which was founded in the year 1984 by Rev. Dr. Fr. J.E. Arulraj.'}</p>
                            <p>{foundation.text3 || 'Located at Kumarapuram Road, Aralvaimozhi, in the Kanyakumari District of Tamil Nadu, DMIEC is committed to providing world-class technical education to rural students — empowering them with cutting-edge knowledge while instilling values of disciplined living.'}</p>
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-4">
                            {[
                                'AICTE Approved',
                                'Anna University Affiliated',
                                '6 UG Programs',
                                '120 CSE Seats (Largest Dept)',
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                                    <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Chairman's Message */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        id="principal"
                    >
                        <div className="bg-slate-950 rounded-[2rem] p-8 sm:p-10 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <Quote size={48} className="text-yellow-400 mb-6 opacity-80" />
                            <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                                &ldquo;{pm.quote1 || 'At our institution, we envision a transformative journey where self-respect leads to self-sustenance. By nurturing capacity through advanced technical skills, we open doors to respectable employment. This empowers our students to realize their potential and market their unique ideas, skills, and products.'}&rdquo;
                            </p>
                            <p className="text-gray-400 mb-8">
                                &ldquo;{pm.quote2 || 'Our mission is to cultivate well-disciplined, intellectually enlightened, and technically proficient individuals. We prepare them to thrive in a rapidly changing world, grounded by a strong spiritual foundation.'}&rdquo;
                            </p>
                            <div className="flex items-center gap-4">
                                {pm.photo && typeof pm.photo === 'object' && pm.photo.url ? (
                                    <img src={pm.photo.url} alt={pm.name || 'Chairman'} className="w-12 h-12 rounded-full object-cover" />
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                                        <GraduationCap size={22} className="text-white" />
                                    </div>
                                )}
                                <div>
                                    <div className="font-bold text-white">{pm.name || 'Rev. Fr. Dr. J.E. Arul Raj'}</div>
                                    <div className="text-gray-400 text-sm">{pm.title || 'Founder & Chairman'}</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tighter">Vision & Mission</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-[2rem] p-8 sm:p-10 border border-slate-100 shadow-sm">
                            <div className="text-blue-600 font-bold text-xs tracking-widest uppercase mb-4">Vision</div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{vision.visionTitle || 'A Premier Technical Education Hub'}</h3>
                            <p className="text-slate-600 leading-relaxed">{vision.visionText || 'To elevate our institution into a premier technical education hub, empowering rural students with cutting-edge knowledge, while instilling disciplined living.'}</p>
                        </div>
                        <div className="bg-white rounded-[2rem] p-8 sm:p-10 border border-slate-100 shadow-sm">
                            <div className="text-blue-600 font-bold text-xs tracking-widest uppercase mb-4">Mission</div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{vision.missionTitle || 'Empowering Through Excellence'}</h3>
                            <ul className="space-y-3 text-slate-600">
                                {missionPoints.map((point: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <CheckCircle size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-14">
                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tighter">Core Values</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {values.map((val: { icon: LucideIcon; title: string; desc: string }, idx: number) => {
                        const Icon = val.icon;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white border border-slate-100 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all"
                            >
                                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                                    <Icon size={26} className="text-blue-600" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-3">{val.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{val.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 bg-slate-950 mx-4 sm:mx-6 lg:mx-8 rounded-[2.5rem] mb-16 overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 sm:px-8">
                    <div className="text-center mb-14">
                        <p className="text-yellow-400 font-bold text-sm tracking-widest uppercase mb-3">Our Journey</p>
                        <h2 className="text-4xl font-black text-white tracking-tighter">Milestones & History</h2>
                    </div>
                    <div className="relative">
                        <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px bg-white/10" />
                        <div className="space-y-8">
                            {timeline.map((item: { year: string; event: string }, idx: number) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`flex items-start gap-6 ${idx % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
                                >
                                    <div className={`${idx % 2 === 0 ? 'sm:text-right' : 'sm:text-left'} hidden sm:block flex-1`}>
                                        {idx % 2 !== 0 && <p className="text-slate-400 text-sm pt-1">{item.event}</p>}
                                        {idx % 2 === 0 && <p className="text-white font-bold text-xl">{item.year}</p>}
                                    </div>
                                    <div className="relative z-10 flex-shrink-0">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-black text-sm shadow-lg">
                                            {item.year.slice(2)}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-white font-bold text-xl sm:hidden">{item.year}</p>
                                        {idx % 2 !== 0 && <p className="text-white font-bold text-xl hidden sm:block">{item.year}</p>}
                                        {idx % 2 === 0 && <p className="text-slate-400 text-sm pt-1 hidden sm:block">{item.event}</p>}
                                        <p className="text-slate-400 text-sm sm:hidden">{item.event}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center max-w-3xl mx-auto px-4 sm:px-6">
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-6">Become Part of the DMIEC Family</h2>
                <p className="text-slate-500 text-lg mb-8">Join thousands of students who built their careers at DMI Engineering College.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/admissions" className="group inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-8 py-4 rounded-full hover:bg-blue-700 transition-all shadow-lg hover:-translate-y-0.5">
                        Apply Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-slate-200 text-slate-700 font-bold px-8 py-4 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all">
                        Contact Us
                    </Link>
                </div>
            </section>
        </div>
    );
}
