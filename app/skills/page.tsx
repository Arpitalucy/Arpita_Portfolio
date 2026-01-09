"use client";

import { motion } from "framer-motion";
import { Server, Database, Cloud, Terminal, CheckCircle, Bug } from "lucide-react";

const skillsData = [
  {
    category: "Backend Development",
    icon: <Server className="w-6 h-6" />,
    skills: [
      "Python",
      "FastAPI",
      "Django (Basic)",
      "REST API Design",
      "Authentication & RBAC",
    ],
  },
  {
    category: "Databases",
    icon: <Database className="w-6 h-6" />,
    skills: ["PostgreSQL", "SQL", "Data Modeling"],
  },
  {
    category: "Testing & Tools",
    icon: <Bug className="w-6 h-6" />,
    skills: [
      "Postman",
      "Swagger",
      "PyTest",
      "Manual Testing",
      "Bug Reporting",
      "Jira",
      "Git",
    ],
  },
  {
    category: "Currently Learning",
    icon: <Cloud className="w-6 h-6" />,
    skills: ["AWS (Basics)", "Docker", "CI/CD", "GitHub Actions", "Nginx", "Linux (Basics)"],
  },
];

export default function SkillsPage() {
  return (
    <div className="min-h-screen py-20 bg-slate-50 dark:bg-dark-bg">
      <div className="container-width">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Technical Skills
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            My technical toolkit for building scalable and reliable solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                  {category.icon}
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {category.category}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-md text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "85%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary-500 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
