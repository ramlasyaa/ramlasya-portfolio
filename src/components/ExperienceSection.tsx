import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 text-lavender">
            <Briefcase size={20} />
            <span className="font-heading text-sm uppercase tracking-widest">Experience</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold gradient-text">
            Where I've Worked
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card-strong p-8 md:p-10 bg-gradient-to-br from-lavender/10 to-pink/5"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-xl text-foreground">Web Development Intern</h3>
              <p className="text-lavender font-heading font-medium">Teachnook</p>
            </div>
            <span className="text-sm text-muted-foreground font-body mt-1 md:mt-0">May 2024 – July 2024</span>
          </div>
          <ul className="space-y-2">
            {[
              "Built responsive UI components using HTML and CSS",
              "Reduced development time by 25%",
              "Improved UI consistency and usability",
            ].map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground font-body">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
