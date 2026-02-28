import React from 'react';
import { motion } from 'motion/react';

// Import local images
import heroImg from '../WhatsApp Image 2026-02-28 at 12.17.27 PM.jpeg';
import galleryImg1 from '../WhatsApp Image 2026-02-28 at 12.28.35 PM.jpeg';
import galleryImg2 from '../WhatsApp Image 2026-02-28 at 12.28.54 PM.jpeg';
import galleryImg3 from '../WhatsApp Image 2026-02-28 at 12.29.01 PM.jpeg';
import galleryImg4 from '../WhatsApp Image 2026-02-28 at 12.29.08 PM.jpeg';
import galleryImg5 from '../WhatsApp Image 2026-02-28 at 12.17.27 PM (1).jpeg';

const GalleryPage = () => {
  const images = [
    {
      src: heroImg,
      alt: "Wide shot of the workshop with participants collaborating",
      className: "md:col-span-2 md:row-span-2 aspect-video md:aspect-auto"
    },
    {
      src: galleryImg1,
      alt: "Community members actively collaborating on their laptops during the Vibe Coding session",
      className: "aspect-square"
    },
    {
      src: galleryImg2,
      alt: "A speaker addressing the attendees, explaining the concepts of AI and web development",
      className: "aspect-square"
    },
    {
      src: galleryImg3,
      alt: "A female speaker presenting on stage with the American flag in the background",
      className: "aspect-square"
    },
    {
      src: galleryImg5,
      alt: "Another angle of the workshop showing participants",
      className: "aspect-square"
    },
    {
      src: galleryImg4,
      alt: "A wide shot of the room showing a lively, collaborative atmosphere with participants focused on their screens",
      className: "md:col-span-2 aspect-video"
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Event <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-yellow to-google-red">Gallery</span>
          </h1>
          <p className="text-xl text-zinc-400 leading-relaxed">
            Capturing the energy, collaboration, and excitement of our hands-on Vibe Coding sessions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[300px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-sm font-medium text-white/90">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
