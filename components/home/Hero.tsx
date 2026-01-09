"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Terminal } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-dark-bg transition-colors duration-300">

      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 blur-[100px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-400/20 blur-[100px] animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container-width relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* ---------------- LEFT CONTENT ---------------- */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium">
            <Terminal size={14} />
            Backend Developer
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-violet-600 dark:from-primary-400 dark:to-violet-400">
              Arpita Nayak
            </span>
          </h1>

          <div className="h-8">
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-mono overflow-hidden whitespace-nowrap border-r-4 border-primary-500 animate-typewriter w-0">
              Building modern APIs & backend services
            </p>
          </div>

          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
            Specializing in <strong>Python</strong>, <strong>FastAPI</strong>, and <strong>PostgreSQL</strong>.
            I build reliable backend systems that power real-world applications.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/projects" className="group px-6 py-3 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-all flex items-center gap-2 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40">
              View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link href="/contact" className="px-6 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              Contact Me
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-8 text-slate-500 dark:text-slate-400">
            <a
                href="https://github.com/Arpitalucy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
                <Github size={24} />
            </a>

            <a
                href="https://www.linkedin.com/in/arpita-nayak-085b882b8/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
                <Linkedin size={24} />
            </a>
            </div>

        </motion.div>

        {/* ---------------- RIGHT IMAGE BOX ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-violet-500 rounded-full opacity-20 blur-3xl animate-pulse" />

            <div className="relative w-full h-full rounded-2xl glass-card overflow-hidden flex flex-col items-center justify-center border-2 border-white/20 p-8 text-center">

              {/* Profile Image */}
              <div className="w-48 h-48 mx-auto rounded-full mb-4 overflow-hidden border-2 border-white/30 shadow-lg">
                <Image
                    src="/arpita.jpeg"
                    alt="Arpita Nayak"
                    width={200}
                    height={200}
                    className="object-cover"
                />
                </div>

              {/* Lines */}
              {/* <div className="space-y-2 mb-6">
                <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
                <div className="h-3 w-32 bg-slate-100 dark:bg-slate-800 rounded mx-auto" />
              </div> */}

              {/* Code Box */}
              <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg text-sm font-mono text-left w-full">
                <p className="text-primary-500">
                  def <span className="text-yellow-500">hello_world</span>():
                </p>
                <p className="pl-4 text-slate-600 dark:text-slate-400">
                  return <span className="text-green-500">"Welcome!"</span>
                </p>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
