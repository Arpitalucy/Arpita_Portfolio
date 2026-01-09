export default function Footer() {
    return (
        <footer className="w-full py-6 mt-20 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <div className="container-width flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                <p>Built by Arpita Nayak with Next.js & Tailwind.</p>
                <div className="flex gap-6">
                    <a href="https://github.com/Arpitalucy" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">GitHub</a>
                    <a href="https://www.linkedin.com/in/arpita-nayak-085b882b8/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">LinkedIn</a>
                    {/* <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Twitter</a> */}
                </div>
            </div>
        </footer>
    );
}
