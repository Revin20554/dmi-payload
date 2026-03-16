import Link from 'next/link';
import { Phone, Mail, MapPin, GraduationCap, ArrowRight, ExternalLink } from 'lucide-react';

const LINKS = {
    about: [
        { label: "About DMIEC", href: "/about" },
        { label: "Principal's Message", href: "/about#principal" },
        { label: "Governing Council", href: "/governing-council" },
        { label: "IQAC", href: "/iqac" },
        { label: "NAAC & SSR", href: "/naac" },
    ],
    academics: [
        { label: "Computer Science (CSE)", href: "/departments/cse" },
        { label: "Information Technology (IT)", href: "/departments/it" },
        { label: "AI & Data Science", href: "/departments/aids" },
        { label: "Electronics (ECE)", href: "/departments/ece" },
        { label: "Electrical (EEE)", href: "/departments/eee" },
        { label: "Mechanical (MECH)", href: "/departments/mech" },
    ],
    resources: [
        { label: "Admissions", href: "/admissions" },
        { label: "Placements", href: "/placements" },
        { label: "Research", href: "/research" },
        { label: "Campus Life", href: "/campus-life" },
        { label: "Anti-Ragging Committee", href: "/anti-ragging" },
        { label: "Contact Us", href: "/contact" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-white">
            {/* Top section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg">
                                <GraduationCap size={22} className="text-white" />
                            </div>
                            <div>
                                <span className="font-black text-xl text-white group-hover:text-yellow-400 transition-colors">DMI<span className="text-yellow-400">.</span></span>
                                <div className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">Engineering College</div>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                            A premier technical education hub empowering rural students with cutting-edge knowledge. AICTE approved & affiliated to Anna University, Chennai.
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3 text-sm text-gray-400">
                                <MapPin size={15} className="text-blue-400 flex-shrink-0 mt-0.5" />
                                <span>Kumarapuram Road, Aralvaimozhi, Kanyakumari District, Tamil Nadu — 629 301</span>
                            </div>
                            <a href="tel:9445970141" className="flex items-center gap-3 text-sm text-gray-400 hover:text-yellow-400 transition-colors">
                                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                                +91 94459 70141
                            </a>
                            <a href="tel:9443450712" className="flex items-center gap-3 text-sm text-gray-400 hover:text-yellow-400 transition-colors">
                                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                                +91 94434 50712
                            </a>
                            <a href="mailto:dmieckk@gmail.com" className="flex items-center gap-3 text-sm text-gray-400 hover:text-yellow-400 transition-colors">
                                <Mail size={14} className="text-blue-400 flex-shrink-0" />
                                dmieckk@gmail.com
                            </a>
                        </div>
                    </div>

                    {/* About */}
                    <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-5">About</h4>
                        <ul className="space-y-2.5">
                            {LINKS.about.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-gray-400 text-sm hover:text-yellow-400 transition-colors flex items-center gap-1.5 group">
                                        <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1 text-yellow-400" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Academics */}
                    <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-5">Departments</h4>
                        <ul className="space-y-2.5">
                            {LINKS.academics.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-gray-400 text-sm hover:text-yellow-400 transition-colors flex items-center gap-1.5 group">
                                        <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1 text-yellow-400" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-5">Quick Links</h4>
                        <ul className="space-y-2.5">
                            {LINKS.resources.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-gray-400 text-sm hover:text-yellow-400 transition-colors flex items-center gap-1.5 group">
                                        <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1 text-yellow-400" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Apply CTA */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <Link
                                href="/admissions"
                                className="group flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold px-5 py-3 rounded-full text-sm hover:-translate-y-0.5 transition-all shadow-lg w-fit"
                            >
                                Apply Now 2025-26
                                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} DMI Engineering College. All rights reserved. | Promoted by Sisters of DMI
                    </p>
                    <div className="flex items-center gap-6 text-xs text-gray-500">
                        <a href="https://dmiengg.edu.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                            dmiengg.edu.in <ExternalLink size={11} />
                        </a>
                        <span>|</span>
                        <Link href="/naac" className="hover:text-white transition-colors">NAAC</Link>
                        <Link href="/iqac" className="hover:text-white transition-colors">IQAC</Link>
                        <Link href="/anti-ragging" className="hover:text-white transition-colors">Anti-Ragging</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
