import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-10 text-center border-t border-border/30">
    <p className="text-sm text-muted-foreground font-body flex items-center justify-center gap-1.5">
      Designed with <Heart size={14} className="text-pink fill-pink" /> passion by
      <span className="gradient-text font-heading font-semibold">Ram Lasya</span>
    </p>
  </footer>
);

export default Footer;
