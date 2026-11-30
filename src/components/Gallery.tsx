import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

import gate1 from "@/assets/gate1-soil.png";
import gate2 from "@/assets/gate2-nectar.png";
import gate3 from "@/assets/gate3-fireleaf.png";
import gate4 from "@/assets/gate4-rosegate.png";
import gate5 from "@/assets/gate5-vineoftruth.png";
import gate6 from "@/assets/gate6-moonseed.png";
import gate7 from "@/assets/gate7-nightbloom.png";
import ritualEssentials from "@/assets/ritual-essentials.png";
import dailyCheckin from "@/assets/daily-checkin.png";
import tendWhatSurvives from "@/assets/tend-what-survives.png";
import notEverythingGrows from "@/assets/not-everything-grows.png";
import grimoireJournal from "@/assets/grimoire-journal.png";

const galleryItems = [
  { id: 1, title: "Seven Gates - Gate 7", url: "https://cydnietic.gumroad.com/l/osxoiz", price: "$9", span: "col-span-1 row-span-1", image: gate7 },
  { id: 2, title: "Seven Gates - Gate 6", url: "https://cydnietic.gumroad.com/l/qrupda", price: "$9", span: "col-span-1 row-span-1", image: gate6 },
  { id: 3, title: "Seven Gates - Gate 5", url: "https://cydnietic.gumroad.com/l/quefam", price: "$9", span: "col-span-1 row-span-1", image: gate5 },
  { id: 4, title: "Seven Gates - Gate 4", url: "https://cydnietic.gumroad.com/l/bbtabk", price: "$9", span: "col-span-1 row-span-1", image: gate4 },
  { id: 5, title: "Seven Gates - Gate 3", url: "https://cydnietic.gumroad.com/l/rltwvk", price: "$9", span: "col-span-1 row-span-1", image: gate3 },
  { id: 6, title: "Seven Gates - Gate 2", url: "https://cydnietic.gumroad.com/l/danlnv", price: "$9", span: "col-span-1 row-span-1", image: gate2 },
  { id: 7, title: "Seven Gates - Gate 1", url: "https://cydnietic.gumroad.com/l/uokizk", price: "$9", span: "col-span-1 row-span-1", image: gate1 },
  { id: 8, title: "Rituals Essentials Pack", url: "https://cydnietic.gumroad.com/l/vnrlb", price: "$27", span: "col-span-2 row-span-1", image: ritualEssentials },
  { id: 9, title: "Grimoire Journal/Planner", url: "https://cydnietic.gumroad.com/l/owwzp", price: "$7.99", span: "col-span-1 row-span-1", image: grimoireJournal },
  { id: 10, title: "Tend What Survives", url: "https://cydnietic.gumroad.com/l/dmukgb", price: "$9", span: "col-span-1 row-span-1", image: tendWhatSurvives },
  { id: 11, title: "Daily Check-In Guide", url: "https://cydnietic.gumroad.com/l/hgwuyo", price: "$0+", span: "col-span-1 row-span-1", image: dailyCheckin },
  { id: 12, title: "Not Everything Grows in Daylight", url: "https://cydnietic.gumroad.com/l/mbvkx", price: "$9", span: "col-span-2 row-span-1", image: notEverythingGrows },
];

const Gallery = () => {
  return (
    <section id="gallery" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] uppercase text-primary/70 mb-4">
            Curated
          </p>
          <h2
            className="text-4xl sm:text-5xl font-light text-foreground"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            The <span className="text-primary italic">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryItems.map((item, i) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`${item.span} relative group cursor-pointer overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-500 flex flex-col bg-background/50 hover:bg-primary/5`}
            >
              {item.image ? (
                <div className="relative w-full aspect-[2/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p
                      className="text-lg font-light text-foreground group-hover:text-primary transition-colors duration-300"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.title}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-primary/80 font-medium">{item.price}</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p
                      className="text-lg font-light text-foreground group-hover:text-primary transition-colors duration-300"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.title}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-primary/80 font-medium">{item.price}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
