"use client";

import { Mail, MapPin, Linkedin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen py-20 bg-slate-50 dark:bg-dark-bg">
            <div className="container-width max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-700">

                    {/* Info Side */}
                    <div className="bg-primary-600 p-10 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-6">Let's Chat!</h2>
                            <p className="text-primary-100 mb-8 leading-relaxed">
                                If you have a project or want to discuss backend architecture,
                                I’d love to connect. Always open to new opportunities and meaningful discussions.
                            </p>

                            <div className="space-y-6">
                                {/* Email */}
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                                        <Mail />
                                    </div>
                                    <div>
                                        <p className="text-sm text-primary-200">Email</p>
                                        <a
                                            href="mailto:arpitanayak0303@gmail.com"
                                            className="font-medium hover:underline"
                                        >
                                            arpitanayak0303@gmail.com
                                        </a>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                                        <MapPin />
                                    </div>
                                    <div>
                                        <p className="text-sm text-primary-200">Location</p>
                                        <p className="font-medium">Bhubaneswar, Odisha, India</p>
                                    </div>
                                </div>

                                {/* LinkedIn */}
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                                        <Linkedin />
                                    </div>
                                    <div>
                                        <p className="text-sm text-primary-200">LinkedIn</p>
                                        <a
                                            href="https://www.linkedin.com/in/arpita-nayak-085b882b8/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-medium hover:underline"
                                        >
                                            Connect on LinkedIn
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decoration */}
                        <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-[-20%] left-[-20%] w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
                    </div>

                    {/* Links/Form Side */}
                    <div className="p-10 flex flex-col justify-center items-center text-center">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Get in Touch</h2>
                        <p className="mb-6 text-slate-700 dark:text-slate-300">
                            Click on any option below to reach me directly.
                        </p>

                        <div className="flex flex-col gap-4 w-full max-w-sm">
                            <a
                                href="mailto:arpitanayak0303@gmail.com"
                                className="w-full py-4 px-6 rounded-xl bg-slate-900 dark:bg-primary-600 text-white font-bold hover:bg-slate-800 dark:hover:bg-primary-700 transition-all flex items-center justify-center gap-2"
                            >
                                <Mail /> Email Me
                            </a>

                            <a
                                href="https://www.linkedin.com/in/arpita-nayak-085b882b8/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-4 px-6 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-all flex items-center justify-center gap-2"
                            >
                                <Linkedin /> Connect on LinkedIn
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
