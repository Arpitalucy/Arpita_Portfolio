"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    title: "Student Management System",
    description:
      "A complete backend-driven student management platform supporting student enrollment, attendance, records handling, secure authentication, and structured database operations. Designed with a scalable architecture for educational institutions.",
    tech: ["FastAPI", "PostgreSQL", "REST API", "JWT Auth"],
    github: "https://github.com/Arpitalucy/ALC_Student_Management",
    demo: "#",
    color: "from-blue-500 to-cyan-500",
  },

  {
    title: "Odia OCR Converter",
    description:
      "An OCR-based text extraction tool that converts Odia text from images into editable and digital text. Built to help users digitize printed or handwritten Odia content with accuracy and ease.",
    tech: ["Python", "Tesseract OCR", "Pillow", "Image Processing"],
    github: "https://github.com/Arpitalucy/Odia-OCR-Converter",
    demo: "#",
    color: "from-purple-500 to-pink-500",
  },

  {
    title: "Bulk Excel Odia Translator",
    description:
      "A bulk automation tool that translates large volumes of Excel content into Odia. Designed for organizations and academic use to handle localization and bulk language processing efficiently.",
    tech: ["Python", "Pandas", "Automation", "Excel Processing"],
    github: "https://github.com/Arpitalucy/Bulk-excel-odia-translation",
    demo: "#",
    color: "from-green-500 to-emerald-500",
  },

  {
    title: "Image Green Tint Batch Tool",
    description:
      "A batch-processing image tool that automatically detects and removes green tints from images to improve visual quality. Useful for photo correction, automation workflows and dataset cleaning.",
    tech: ["Python", "Pillow", "OpenCV", "Batch Processing"],
    github: "https://github.com/Arpitalucy/image-green-tint-batch-tool",
    demo: "#",
    color: "from-orange-500 to-red-500",
  },
];


export default function ProjectsPage() {
    return (
        <div className="min-h-screen py-20 bg-slate-50 dark:bg-dark-bg">
            <div className="container-width">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h1>
                    <p className="text-slate-600 dark:text-slate-400">A selection of my best backend work.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3 }}
                            className="group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700"
                        >
                            {/* Top Gradient Border */}
                            <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />

                            <div className="p-8">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-lg bg-gradient-to-br ${project.color} bg-opacity-10 opacity-80`}>
                                        <Code2 className="text-white w-6 h-6" />
                                    </div>
                                    <div className="flex gap-3">
                                        <Link href={project.github} className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                                            <Github size={20} />
                                        </Link>
                                        <Link href={project.demo} className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                                            {/* <ExternalLink size={20} /> */}
                                        </Link>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 text-sm">
                                    {project.tech.map(t => (
                                        <span key={t} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
