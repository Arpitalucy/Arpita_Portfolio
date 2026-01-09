import { Briefcase } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
      <div className="container-width space-y-24">

        {/* Intro */}
        <section className="text-center space-y-6 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            About Me
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            I’m a Backend Developer passionate about building reliable APIs, database-driven
            systems, and practical real-world applications using FastAPI and PostgreSQL.
          </p>
        </section>


        {/* Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Who I Am
            </h2>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            I work as a Full Stack Engineer, focusing on designing scalable backend systems,
            building reliable APIs, managing databases, and ensuring smooth product performance.
            Alongside backend development, I leverage AI tools to efficiently create modern and
            responsive frontend interfaces.
            </p>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Before transitioning into software development, I worked as a Senior Customer Success
            Executive, where I developed strong communication, collaboration, analytical, and
            product testing skills, helping me better understand user needs and build reliable,
            impactful technical solutions.
            </p>


            <h3 className="text-xl font-bold text-slate-900 dark:text-white pt-4">
              Technical Strengths
            </h3>

            <ul className="text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
              <li>• Backend — FastAPI, Python</li>
              <li>• Database — PostgreSQL</li>
              <li>• REST API development</li>
              <li>• Basic Frontend — Javascript, HTML, CSS</li>
              <li>• Testing — Manual Testing, Functional Testing, Bug Reporting, UAT Support</li>
            </ul>

            <div className="flex gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 text-center flex-1">
                <span className="block text-3xl font-bold text-primary-600">3+</span>
                <span className="text-sm text-slate-500">Years Experience</span>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 text-center flex-1">
                <span className="block text-3xl font-bold text-primary-600">Real</span>
                <span className="text-sm text-slate-500">Industry Journey</span>
              </div>
            </div>
          </div>


          {/* RIGHT SIDE TIMELINE */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="text-primary-500" /> Experience Timeline
            </h3>

            <div className="space-y-8 border-l-2 border-slate-200 dark:border-slate-700 pl-8 relative">

              {/* Software Developer I */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white dark:border-slate-800 bg-primary-500"></span>

                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Software Developer I
                </h4>
                <p className="text-primary-600 dark:text-primary-400 text-sm">
                  Aveti Learning • Jun 2025 – Present
                </p>
                <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">
                  Working on backend development with FastAPI and PostgreSQL,
                  building features, fixing bugs, improving performance and contributing
                  to product enhancements.
                </p>
              </div>

              {/* Internship */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white dark:border-slate-800 bg-slate-400"></span>

                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Software Intern
                </h4>
                <p className="text-primary-600 dark:text-primary-400 text-sm">
                  Aveti Learning • Jun 2024 – Jun 2025
                </p>
                <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">
                  Learned backend fundamentals, frontend basics, API development,
                  database handling and contributed to multiple internal projects.
                </p>
              </div>

              {/* Customer Success */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white dark:border-slate-800 bg-slate-400"></span>

                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Senior Customer Success Executive
                </h4>
                <p className="text-primary-600 dark:text-primary-400 text-sm">
                  Aveti Learning • May 2022 – Jun 2024
                </p>
                <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">
                  Handled client coordination, product support, issue analysis,
                  documentation and improved user experience through communication
                  and problem solving.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
