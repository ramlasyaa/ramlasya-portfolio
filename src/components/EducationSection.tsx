import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Tech Artificial Intelligence & Data Science",
    school: "Amrita Vishwa Vidyapeetham",
    year: "2023 – 2027",
    score: "CGPA: 7.5",
  },
  {
    degree: "Intermediate",
    school: "Narayana Junior College",
    year: "2021 – 2023",
    score: "95%",
  },
  {
    degree: "Secondary Education",
    school: "Roshini Ratnam EM High School",
    year: "2021",
    score: "99%",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 text-pink">
            <GraduationCap size={20} />
            <span className="font-heading text-sm uppercase tracking-widest">Education</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold gradient-text">
            My Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-lavender/40 via-pink/40 to-rose/40" />

          <div className="space-y-12">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-start md:items-center gap-6`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-lavender -translate-x-1/2 z-10 shadow-glow-soft" />

                <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="glass-card p-6 hover:shadow-glow-soft transition-shadow duration-300">
                    <span className="text-xs text-lavender font-heading font-semibold uppercase tracking-wider">{edu.year}</span>
                    <h3 className="font-heading font-bold text-lg text-foreground mt-1">{edu.degree}</h3>
                    <p className="text-sm text-muted-foreground font-body">{edu.school}</p>
                    <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-pink/15 text-pink font-heading font-semibold">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
