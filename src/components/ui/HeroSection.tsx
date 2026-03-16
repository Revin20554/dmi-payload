"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

const DEFAULT_SLIDES = [
    {
        image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop",
        tagline: "DEFINE YOUR FUTURE",
        title: "Empowering Rural Minds",
        subtitle: "A premier technical education hub cultivating the leaders of tomorrow with discipline, integrity, and cutting-edge innovation.",
        cta: "Start Your Journey",
        link: "/admissions"
    },
    {
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
        tagline: "INNOVATE & INSPIRE",
        title: "Excellence in Research",
        subtitle: "Fostering technological progress through our dedicated Center of Excellence and state-of-the-art laboratories.",
        cta: "Discover Research",
        link: "/research"
    }
];

type CmsSlide = {
    tagline?: string | null;
    title: string;
    subtitle?: string | null;
    ctaText?: string | null;
    ctaLink?: string | null;
    imageUrl?: string | null;
    image?: { url?: string } | null;
};

export default function HeroSection({ cmsSlides }: { cmsSlides?: CmsSlide[] | null }) {
    const HERO_SLIDES = (cmsSlides && cmsSlides.length > 0)
        ? cmsSlides.map(s => ({
            image: (s.image && typeof s.image === 'object' && s.image.url)
                ? s.image.url
                : (s.imageUrl || DEFAULT_SLIDES[0].image),
            tagline: s.tagline || '',
            title: s.title,
            subtitle: s.subtitle || '',
            cta: s.ctaText || 'Learn More',
            link: s.ctaLink || '/admissions',
        }))
        : DEFAULT_SLIDES;
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
        }, 7000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-screen min-h-[800px] w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
                    className="absolute inset-0"
                >
                    {/* Background Image with Parallax feel */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${HERO_SLIDES[currentSlide].image})` }}
                    />
                    {/* Complex Gradient Overlay for dramatic modern effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`content-${currentSlide}`}
                        className="max-w-3xl pt-20"
                    >
                        {/* Tagline */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex items-center gap-4 mb-6"
                        >
                            <div className="w-12 h-0.5 bg-yellow-400"></div>
                            <span className="text-yellow-400 font-bold tracking-[0.2em] text-sm uppercase">
                                {HERO_SLIDES[currentSlide].tagline}
                            </span>
                        </motion.div>

                        {/* Main Title - Huge & Bold */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-6xl sm:text-7xl md:text-8xl font-black text-white leading-[1.1] tracking-tighter mb-8"
                        >
                            {HERO_SLIDES[currentSlide].title}
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-2xl mb-12"
                        >
                            {HERO_SLIDES[currentSlide].subtitle}
                        </motion.p>

                        {/* Action Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="flex flex-col sm:flex-row gap-6 items-center"
                        >
                            <Link
                                href={HERO_SLIDES[currentSlide].link}
                                className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-full transition-all hover:bg-yellow-400"
                            >
                                {HERO_SLIDES[currentSlide].cta}
                                <div className="bg-black text-white rounded-full p-1 group-hover:bg-black group-hover:text-yellow-400 transition-colors">
                                    <ArrowRight size={16} />
                                </div>
                            </Link>

                            <button className="group flex items-center gap-4 text-white hover:text-yellow-400 font-semibold transition-colors">
                                <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center group-hover:border-yellow-400 bg-white/5 backdrop-blur-sm transition-all">
                                    <Play size={20} className="ml-1" fill="currentColor" />
                                </div>
                                Watch Campus Tour
                            </button>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Modern Slide Indicators */}
            <div className="absolute bottom-12 right-8 md:right-16 z-20 flex flex-col items-center gap-4">
                {HERO_SLIDES.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className="group relative flex items-center justify-center w-8 h-8 focus:outline-none"
                        aria-label={`Go to slide ${index + 1}`}
                    >
                        {index === currentSlide ? (
                            <motion.div
                                layoutId="activeIndicator"
                                className="absolute w-2 h-16 bg-yellow-400 rounded-full"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        ) : (
                            <div className="w-1 h-8 bg-white/30 rounded-full group-hover:bg-white/60 transition-colors" />
                        )}
                    </button>
                ))}
                <div className="mt-4 text-white/50 text-xs font-mono tracking-widest hidden md:block rotate-90 origin-left translate-y-16">
                    0{currentSlide + 1} / 0{HERO_SLIDES.length}
                </div>
            </div>
        </div>
    );
}
