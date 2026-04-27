import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4 text-lavender">
            <Sparkles size={20} />
            <span className="font-heading text-sm uppercase tracking-widest">About Me</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold gradient-text">
            Who I Am
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card-strong p-8 md:p-12 space-y-5"
        >
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground font-body">
            I'm Ram Lasya, a final-year{" "}
            <span className="text-lavender font-semibold">B.Tech student in AI & Data Science</span>{" "}
            at Amrita Vishwa Vidyapeetham, Coimbatore. I like building things that actually work —
            not just notebooks, but systems you can run, test, and explain.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground font-body">
            My focus areas are{" "}
            <span className="text-pink font-semibold">deep learning, computer vision, NLP, and agentic AI</span>.
            I've worked on audio deepfake detection (with a published IEEE paper), real-time drowsiness
            detection, LLM-based lead capture agents, and energy forecasting using stacked LSTMs.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground font-body">
            I care about writing{" "}
            <span className="text-rose font-semibold">clean, readable code</span>{" "}
            that someone else can actually understand and run. If I build something, it goes on GitHub —
            with a proper README, correct folder structure, and real documentation.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
