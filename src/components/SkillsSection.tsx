import { motion } from "framer-motion";
import { Code, Brain, Wrench, Globe, Cpu, FlaskConical } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
    color: "from-lavender/20 to-pink/10",
  },
  {
    title: "AI / ML",
    icon: Brain,
    skills: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "LangGraph", "LangChain"],
    color: "from-pink/20 to-rose/10",
  },
  {
    title: "Deep Learning",
    icon: Cpu,
    skills: ["CNN", "LSTM", "BERT", "Transformers", "TF-IDF", "Sentence Embeddings"],
    color: "from-rose/20 to-lavender/10",
  },
  {
    title: "Data & Audio",
    icon: FlaskConical,
    skills: ["Pandas", "NumPy", "Librosa", "OpenCV", "Matplotlib"],
    color: "from-lavender/15 to-rose/15",
  },
  {
    title: "Tools & Infra",
    icon: Wrench,
    skills: ["Git", "GitHub", "Linux", "Jupyter", "VS Code", "Docker (basics)"],
    color: "from-pink/15 to-lavender/15",
  },
  {
    title: "Web",
    icon: Globe,
    skills: ["React", "FastAPI", "Flask", "HTML", "CSS"],
    color: "from-rose/15 to-pink/15",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 text-pink">
            <Brain size={20} />
            <span className="font-heading text-sm uppercase tracking-widest">Skills</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold gradient-text">
            What I Know
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-card p-6 bg-gradient-to-br ${cat.color} group cursor-default`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-lavender/20 flex items-center justify-center group-hover:bg-lavender/30 transition-colors">
                  <cat.icon size={20} className="text-lavender" />
                </div>
                <h3 className="font-heading font-semibold text-foreground">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-full bg-background/60 text-muted-foreground border border-border/50 font-body"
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
};

export default SkillsSection;
