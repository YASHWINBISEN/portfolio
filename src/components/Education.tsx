import { motion } from "motion/react";
import { portfolioData } from "../data/portfolio";
import { GraduationCap, BookOpen } from "lucide-react";

export function Education() {
  const { education, experience } = portfolioData;

  return (
    <section className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-violet-500" size={32} />
              <h2 className="text-3xl font-bold">Education</h2>
            </div>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-slate-800">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-violet-500 border-4 border-slate-900" />
                  <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-violet-400 font-medium mb-2">{edu.institution}</p>
                  <p className="text-sm text-slate-400 mb-4">{edu.year}</p>
                  
                  <div>
                    <p className="text-sm font-semibold text-slate-300 mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, i) => (
                        <span key={i} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience / Learning */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="text-blue-500" size={32} />
              <h2 className="text-3xl font-bold">Experience & Learning</h2>
            </div>
            
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-slate-800">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900" />
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                  <p className="text-blue-400 font-medium mb-2">{exp.company}</p>
                  <p className="text-sm text-slate-400 mb-3">{exp.duration}</p>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
