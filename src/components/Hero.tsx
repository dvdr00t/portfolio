'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import TypewriterEffect from './TypewriterEffect';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
    const { content } = useLanguage();
    const { hero } = content;
    const featuredBadge = content.badges.items.find(
        (badge) => 'id' in badge && badge.id === 'claude-certified-architect'
    );

    return (
        <section className="min-h-screen flex items-center justify-center pt-24 pb-12 md:pt-28 relative overflow-hidden">
            {/* Background Gradient Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="text-center md:text-left order-2 md:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold font-outfit mb-4 md:mb-6 tracking-tight">
                            <span className="text-gradient drop-shadow-lg">
                                {hero.title.replace("Hi, I’m ", "Hi, I'm\n")}
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-sm sm:text-base md:text-xl text-slate-400 max-w-2xl mx-auto md:mx-0 mb-4 md:mb-6 leading-relaxed"
                    >
                        {hero.subtitle}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="mb-6 md:mb-10 h-6 md:h-8 flex justify-center md:justify-start text-sm md:text-base"
                    >
                        <TypewriterEffect words={hero.dynamicText} />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-wrap items-center justify-center md:justify-start gap-4"
                    >
                        <Link
                            href="#about"
                            className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-white text-slate-950 rounded-full font-semibold text-sm md:text-base hover:bg-slate-200 transition-colors duration-300 group shadow-sm"
                        >
                            {hero.cta}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white rounded-full font-semibold text-sm md:text-base border border-slate-700/60 hover:border-slate-500 transition-all duration-300 group shadow-sm backdrop-blur-sm"
                        >
                            {hero.ctaContact || 'Contact me'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-slate-400 group-hover:text-white" />
                        </Link>
                    </motion.div>

                    {featuredBadge && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="mt-8 max-w-xl mx-auto md:mx-0"
                        >
                            <Link
                                href={featuredBadge.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 rounded-2xl border border-blue-500/40 bg-slate-900/60 p-4 text-left shadow-lg shadow-blue-500/10 transition-colors hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950"
                            >
                                <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl bg-white">
                                    <Image
                                        src={featuredBadge.imageUrl}
                                        alt={featuredBadge.name}
                                        fill
                                        sizes="(min-width: 640px) 96px, 80px"
                                        className="object-contain p-1"
                                        priority
                                    />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-400 certification-accent mb-1">
                                        {hero.featuredCertification}
                                    </p>
                                    <h2 className="text-base sm:text-lg font-semibold leading-snug text-slate-100">
                                        {featuredBadge.name}
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-400">Anthropic</p>
                                    <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-blue-400 certification-accent group-hover:underline">
                                        {hero.verifyCertification}
                                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    )}
                </div>

                {/* Profile Picture */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="order-1 md:order-2 flex justify-center md:justify-end"
                >
                    <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-80 md:h-80 lg:w-96 lg:h-96">
                        {/* Decorative Circle */}
                        <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-2xl animate-pulse" />

                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl"
                        >
                            <Image
                                src="/profile.png"
                                alt="Profile Picture"
                                fill
                                className="object-cover hover:scale-110 transition-transform duration-700"
                                priority
                            />
                        </motion.div>

                        {/* Floating Badge/Element (Optional - e.g. a code icon or small decoration) */}
                        <motion.div
                            animate={{ y: [0, 15, 0], rotate: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 w-10 h-10 md:w-16 md:h-16 bg-slate-900 rounded-xl md:rounded-2xl border border-slate-800 flex items-center justify-center shadow-xl"
                        >
                            <span className="text-xl md:text-3xl">🚀</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
