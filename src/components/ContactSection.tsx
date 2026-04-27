import { motion } from "framer-motion";
import { Phone, Mail, Linkedin, Github, Heart } from "lucide-react";

const contacts = [
  { icon: Phone, label: "Phone", value: "+91 9866639944", href: "tel:+919866639944" },
  { icon: Mail, label: "Email", value: "lassireddyram@gmail.com", href: "mailto:lassireddyram@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "ram-lasya", href: "https://linkedin.com/in/ram-lasya-405035336" },
  { icon: Github, label: "GitHub", value: "ramlasyaa", href: "https://github.com/ramlasyaa" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 text-rose">
            <Heart size={20} />
            <span className="font-heading text-sm uppercase tracking-widest">Contact</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold gradient-text">
            Let's Connect
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card-strong p-6 flex items-center gap-4 group hover:shadow-glow transition-all duration-300 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-lavender/20 to-pink/20 flex items-center justify-center group-hover:from-lavender/30 group-hover:to-pink/30 transition-colors">
                <c.icon size={22} className="text-lavender" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-heading uppercase tracking-wider">{c.label}</p>
                <p className="font-body text-foreground font-medium">{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
