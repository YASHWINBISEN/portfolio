import { motion } from "motion/react";
import { portfolioData } from "../data/portfolio";
import { Download } from "lucide-react";

export function About() {
  const { about, personal } = portfolioData;

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-violet-500 rounded-full mb-8" />
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              {about.story}
            </p>
            <a
              href={personal.resumeUrl}
              className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              <Download size={20} /> Download Resume
            </a>
          </div>
          
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">Core Strengths</h3>
              <ul className="space-y-4">
                {about.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-violet-500 shrink-0" />
                    <span className="text-slate-300">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
