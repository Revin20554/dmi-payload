"use client";

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, ChevronDown, ArrowRight, GraduationCap } from 'lucide-react';

const NAV_ITEMS = [
    {
        label: 'About',
        href: '/about',
        children: [
            { label: 'About Us', href: '/about', desc: 'Our story, vision & mission' },
            { label: 'Principal\'s Message', href: '/about#principal', desc: 'Message from the principal' },
            { label: 'Governing Council', href: '/governing-council', desc: 'College leadership team' },
            { label: 'IQAC', href: '/iqac', desc: 'Quality assurance committee' },
            { label: 'NAAC & SSR', href: '/naac', desc: 'Accreditation details' },
        ],
    },
    {
        label: 'Academics',
        href: '/departments',
        children: [
            { label: 'All Departments', href: '/departments', desc: 'Explore all engineering departments' },
            { label: 'Computer Science', href: '/departments/cse', desc: 'B.E. CSE — 120 seats' },
            { label: 'Information Technology', href: '/departments/it', desc: 'B.Tech IT — 60 seats' },
            { label: 'AI & Data Science', href: '/departments/aids', desc: 'B.Tech AI&DS — 60 seats' },
            { label: 'Electronics & Communication', href: '/departments/ece', desc: 'B.E. ECE — 60 seats' },
            { label: 'Electrical & Electronics', href: '/departments/eee', desc: 'B.E. EEE — 60 seats' },
            { label: 'Mechanical Engineering', href: '/departments/mech', desc: 'B.E. Mech — 60 seats' },
        ],
    },
    {
        label: 'Admissions',
        href: '/admissions',
        children: [
            { label: 'How to Apply', href: '/admissions', desc: 'Step-by-step admission guide' },
            { label: 'Courses Offered', href: '/admissions#courses', desc: 'All UG programs offered' },
            { label: 'Fee Structure', href: '/admissions#fees', desc: 'Tuition and hostel fees' },
            { label: 'Scholarships', href: '/admissions#scholarships', desc: 'Scholarships & financial aid' },
        ],
    },
    {
        label: 'Placements',
        href: '/placements',
        children: [
            { label: 'Placement Overview', href: '/placements', desc: 'Our placement track record' },
            { label: 'Training Cell', href: '/placements#training', desc: 'Soft skills & aptitude training' },
            { label: 'Recruiters', href: '/placements#recruiters', desc: 'Companies that hire from us' },
            { label: 'Placement Records', href: '/placements#records', desc: 'Placed students list' },
        ],
    },
    {
        label: 'Research',
        href: '/research',
        children: [
            { label: 'Research Overview', href: '/research', desc: 'Our R&D initiatives' },
            { label: 'Funded Projects', href: '/research#funded', desc: 'Externally funded research' },
            { label: 'Publications', href: '/research#publications', desc: 'Faculty & student papers' },
            { label: 'Centre of Excellence', href: '/research#coe', desc: 'Drone technology & Oracle RPA' },
            { label: 'MoUs', href: '/research#mous', desc: 'Industry partnerships' },
        ],
    },
    {
        label: 'Campus',
        href: '/campus-life',
        children: [
            { label: 'Campus Life', href: '/campus-life', desc: 'Life at DMIEC' },
            { label: 'Facilities', href: '/campus-life#facilities', desc: 'Labs, library, hostel & more' },
            { label: 'Gallery', href: '/campus-life#gallery', desc: 'Photos from campus events' },
            { label: 'Sports & Culture', href: '/campus-life#sports', desc: 'Sports & cultural activities' },
            { label: 'Anti-Ragging', href: '/anti-ragging', desc: 'Safe campus policies' },
        ],
    },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
    const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 60);
    });

    const handleMouseEnter = (label: string) => {
        if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
        setActiveDropdown(label);
    };
    const handleMouseLeave = () => {
        dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 150);
    };

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isMobileMenuOpen]);

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            {/* Top bar */}
            <motion.div
                initial={false}
                animate={{ height: isScrolled ? 0 : 'auto', opacity: isScrolled ? 0 : 1 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-950 text-white text-xs overflow-hidden"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <a href="mailto:dmieckk@gmail.com" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
                            <Mail size={12} />
                            <span className="hidden sm:inline">dmieckk@gmail.com</span>
                        </a>
                        <a href="tel:9445970141" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
                            <Phone size={12} />
                            <span>+91 94459 70141</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/admissions" className="font-bold text-yellow-400 tracking-wider hover:text-yellow-300 transition-colors">
                            APPLY NOW
                        </Link>
                        <span className="text-slate-600">|</span>
                        <Link href="/contact" className="hover:text-gray-300 transition-colors">Enquire</Link>
                    </div>
                </div>
            </motion.div>

            {/* Main nav */}
            <div className="px-4 sm:px-6 lg:px-8 pt-3 pb-1">
                <motion.nav
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    className={`max-w-7xl mx-auto rounded-2xl transition-all duration-500 ${isScrolled
                        ? 'bg-slate-950/95 backdrop-blur-2xl shadow-2xl border border-white/5 py-3 px-5'
                        : 'bg-black/20 backdrop-blur-xl border border-white/10 py-3 px-6 shadow-lg'
                        }`}
                >
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <GraduationCap size={20} className="text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-black text-lg text-white tracking-tight leading-none group-hover:text-yellow-400 transition-colors">
                                    DMI<span className="text-yellow-400">.</span>
                                </span>
                                <span className="text-[9px] text-gray-400 tracking-[0.15em] uppercase font-medium">Engineering College</span>
                            </div>
                        </Link>

                        {/* Desktop nav */}
                        <div className="hidden lg:flex items-center">
                            {NAV_ITEMS.map((item) => (
                                <div
                                    key={item.label}
                                    className="relative"
                                    onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <Link
                                        href={item.href}
                                        className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all text-gray-200 hover:text-white hover:bg-white/8 ${activeDropdown === item.label ? 'text-white bg-white/8' : ''}`}
                                    >
                                        {item.label}
                                        {item.children && (
                                            <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                                        )}
                                    </Link>

                                    {/* Dropdown */}
                                    <AnimatePresence>
                                        {item.children && activeDropdown === item.label && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                                                transition={{ duration: 0.15, ease: "easeOut" }}
                                                onMouseEnter={() => handleMouseEnter(item.label)}
                                                onMouseLeave={handleMouseLeave}
                                                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                                            >
                                                <div className="p-2">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            className="flex flex-col px-4 py-3 rounded-xl hover:bg-white/8 transition-colors group"
                                                            onClick={() => setActiveDropdown(null)}
                                                        >
                                                            <span className="text-sm font-semibold text-white group-hover:text-yellow-400 transition-colors">{child.label}</span>
                                                            <span className="text-xs text-gray-500 mt-0.5">{child.desc}</span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>

                        {/* Apply Now Button */}
                        <div className="hidden md:flex items-center gap-3">
                            <Link
                                href="/admissions"
                                className="group relative flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-sm font-bold px-6 py-2.5 rounded-full shadow-lg hover:shadow-yellow-400/30 hover:-translate-y-0.5 transition-all"
                            >
                                Apply Now
                                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className="lg:hidden p-2.5 rounded-xl text-white bg-white/10 hover:bg-white/20 transition-all"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </motion.nav>
            </div>

            {/* Mobile menu overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 top-0 lg:hidden z-40 bg-slate-950/98 backdrop-blur-2xl overflow-y-auto"
                    >
                        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/10">
                            <Link href="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                                    <GraduationCap size={18} className="text-white" />
                                </div>
                                <span className="font-black text-white text-lg">DMI<span className="text-yellow-400">.</span></span>
                            </Link>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-xl text-white bg-white/10">
                                <X size={22} />
                            </button>
                        </div>

                        <nav className="px-4 py-4 space-y-1">
                            {NAV_ITEMS.map((item, idx) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                >
                                    {item.children ? (
                                        <>
                                            <button
                                                onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                                                className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-white font-semibold hover:bg-white/8 transition-colors"
                                            >
                                                {item.label}
                                                <ChevronDown size={18} className={`transition-transform ${mobileExpanded === item.label ? 'rotate-180' : ''}`} />
                                            </button>
                                            <AnimatePresence>
                                                {mobileExpanded === item.label && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="overflow-hidden ml-4 border-l border-white/10 pl-4 mb-2"
                                                    >
                                                        {item.children.map((child) => (
                                                            <Link
                                                                key={child.href}
                                                                href={child.href}
                                                                className="block py-2.5 text-sm text-gray-400 hover:text-yellow-400 transition-colors"
                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                            >
                                                                {child.label}
                                                            </Link>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className="block px-4 py-3.5 rounded-xl text-white font-semibold hover:bg-white/8 transition-colors"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </motion.div>
                            ))}
                        </nav>

                        <div className="px-4 pb-8 pt-4 border-t border-white/10">
                            <Link
                                href="/admissions"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold py-4 rounded-2xl w-full"
                            >
                                Apply Now <ArrowRight size={18} />
                            </Link>
                            <div className="mt-6 flex flex-col gap-3 text-sm text-gray-400">
                                <a href="tel:9445970141" className="flex items-center gap-2 hover:text-yellow-400">
                                    <Phone size={15} /> +91 94459 70141
                                </a>
                                <a href="mailto:dmieckk@gmail.com" className="flex items-center gap-2 hover:text-yellow-400">
                                    <Mail size={15} /> dmieckk@gmail.com
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
