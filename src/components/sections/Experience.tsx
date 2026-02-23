"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-2">Experience</h2>
          <div className="w-12 h-1 bg-blue-600 mb-10 rounded" />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-l-2 border-blue-600 pl-6"
              >
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <div className="flex gap-3 text-sm text-gray-500 dark:text-gray-400 mt-1 mb-3">
                  <span className="font-medium text-blue-600">{exp.company}</span>
                  <span>&bull;</span>
                  <span>{exp.duration}</span>
                </div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                  {exp.description.map((point, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
