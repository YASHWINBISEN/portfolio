import { motion } from "motion/react";
import { portfolioData } from "../data/portfolio";

export function Skills() {
  const { skills } = portfolioData;

  const categories = [
    { title: "Programming Languages", items: skills.programming },
    { title: "Core CS Concepts", items: skills.coreCS },
    { title: "Tools & Technologies", items: skills.tools },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-violet-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8"
            >
              <h3 className="text-xl font-semibold mb-6 text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-slate-900 text-slate-300 text-sm font-medium rounded-lg border border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
