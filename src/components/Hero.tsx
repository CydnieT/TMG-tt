import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/midnight-gardens-hero.png";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-end justify-center overflow-hidden">
      {/* Full-bleed hero image */}
      <img
        src={heroImage}
        alt="The Midnight Garden"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      {/* Dark gradient overlay for smooth blend into gallery */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-primary/40" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
