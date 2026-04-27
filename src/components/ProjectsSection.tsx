import { motion } from "framer-motion";
import { Folder, Mic, Eye, FileText, Zap, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "VoxGuard",
    subtitle: "Audio Deepfake Voice Detection",
    icon: Mic,
    description: "Detects AI-generated fake voices using CNN-LSTM trained on MFCC spectrogram features. Research paper published at CONIT 2026 (IEEE).",
    bullets: [
      "CNN-LSTM architecture on MFCC features",
      "Trained on ASVspoof 2019 dataset",
      "~91% accuracy on evaluation set",
      "IEEE CONIT 2026 — published paper",
    ],
    tech: ["Python", "TensorFlow", "Librosa", "CNN-LSTM"],
    github: "https://github.com/ramlasyaa/VoxGuard",
    gradient: "from-lavender/20 via-pink/10 to-transparent",
  },
  {
    title: "DrowsyGuard",
    subtitle: "Real-Time Driver Drowsiness Detection",
    icon: Eye,
    description: "Live webcam system that detects eye closure using OpenCV + a CNN classifier, and triggers audio alarm after ~2 seconds of closed eyes.",
    bullets: [
      "Haar Cascade face + eye detection",
      "CNN trained on MRL Eye Dataset (~84K images)",
      "~96% eye classification accuracy",
      "Configurable drowsiness threshold",
    ],
    tech: ["Python", "OpenCV", "TensorFlow", "CNN"],
    github: "https://github.com/ramlasyaa/DrowsyGuard",
    gradient: "from-pink/20 via-rose/10 to-transparent",
  },
  {
    title: "ResumeRank",
    subtitle: "Automated Resume Screening",
    icon: FileText,
    description: "Ranks candidate resumes against a job description using both TF-IDF keyword matching and BERT semantic embeddings. Exports results to CSV.",
    bullets: [
      "TF-IDF + Cosine Similarity ranking",
      "BERT sentence embeddings (semantic mode)",
      "Supports PDF, DOCX, and TXT formats",
      "Outputs ranked table + CSV report",
    ],
    tech: ["Python", "Scikit-learn", "BERT", "PyPDF2"],
    github: "https://github.com/ramlasyaa/ResumeRank",
    gradient: "from-rose/20 via-lavender/10 to-transparent",
  },
  {
    title: "GridSense",
    subtitle: "LSTM Energy Forecasting for Microgrids",
    icon: Zap,
    description: "Stacked LSTM model forecasting electricity demand in a solar + battery microgrid to enable smarter charge/discharge decisions.",
    bullets: [
      "3-layer stacked LSTM (128 → 64 → 32 units)",
      "96-step (24h) lookback, 4-step (1h) forecast",
      "MAPE ~4.2% on microgrid simulation data",
      "Full battery management logic included",
    ],
    tech: ["Python", "TensorFlow", "Pandas", "LSTM"],
    github: "https://github.com/ramlasyaa/GridSense",
    gradient: "from-lavender/15 via-pink/15 to-transparent",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 text-rose">
            <Folder size={20} />
            <span className="font-heading text-sm uppercase tracking-widest">Projects</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold gradient-text">
            What I've Built
          </h2>
          <p className="mt-4 text-muted-foreground font-body max-w-xl mx-auto">
            End-to-end projects — from idea to working code on GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`glass-card-strong p-8 bg-gradient-to-br ${p.gradient} group hover:shadow-glow transition-shadow duration-500 flex flex-col`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-lavender/20 flex items-center justify-center group-hover:bg-lavender/30 transition-colors">
                  <p.icon size={20} className="text-lavender" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground font-body">{p.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">
                {p.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {p.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-5 mt-auto">
                {p.tech.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-xs rounded-full bg-lavender/15 text-lavender border border-lavender/20 font-body">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-heading font-medium text-lavender hover:text-pink transition-colors"
              >
                <Github size={15} />
                View on GitHub
                <ExternalLink size={13} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
