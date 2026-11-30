import { motion } from "framer-motion";

const Footer = () => (
  <footer className="border-t border-border py-12 px-6">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl text-primary tracking-[0.15em]"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        The Midnight Garden
      </motion.p>
      <p className="text-xs text-muted-foreground/50 tracking-wider">
        © 2026 The Midnight Garden
      </p>
    </div>
  </footer>
);

export default Footer;
