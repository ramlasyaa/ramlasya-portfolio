import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6 px-6 py-2 rounded-full glass-card text-sm font-body text-muted-foreground"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            ✨ Welcome to my world
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6">
            <span className="gradient-text">Ram Lasya</span>
          </h1>

          <motion.p
            className="text-lg md:text-xl font-heading font-medium text-lavender mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Artificial Intelligence & Data Science Engineer
          </motion.p>

          <motion.p
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 font-body leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Building intelligent systems that connect data, machines, and people.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#projects" className="glow-button">View Projects</a>
            <a
              href="https://github.com/ramlasyaa"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button-outline flex items-center gap-2"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/ram-lasya-405035336"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button-outline flex items-center gap-2"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href="#contact" className="glow-button-outline flex items-center gap-2">
              <Mail size={18} /> Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="text-lavender/60" size={28} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
