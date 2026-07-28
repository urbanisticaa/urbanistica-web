"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Strategy first",
    text: "Every project begins with a clear strategy focused on your business goals and long-term growth.",
  },
  {
    title: "Creative Vision",
    text: "From graphics to videos, every piece of content is designed to capture attention and strengthen your brand identity.",
  },
  {
    title: "Real Results",
    text: "We focus on measurable results that increase visibility, generate leads, and help your business grow consistently.",
  },
  {
    title: "Growth Partner",
    text: "We work as an extension of your team, providing continuous support to help your brand move forward.",
  },
];

export default function Trust() {
  return (
    <section className="px-8 pt-8 pb-24">
      <div className="mx-auto max-w-[1450px]">
        <div
          className="h-[4px] w-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(79, 22, 31) 0%, rgb(165, 46, 63) 30.288%, rgb(238, 158, 68) 69.231%, rgb(148, 227, 231) 100%)",
          }}
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center text-[48px] leading-none brand-gradient"
        >
          Built for businesses that want to grow
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative text-center"
            >
              <div
                className="absolute left-1/2 top-0 h-[222px] w-[4px] -translate-x-1/2"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgb(79, 22, 31) 0%, rgb(165, 46, 63) 30.288%, rgb(238, 158, 68) 69.231%, rgb(148, 227, 231) 100%)",
                  transform: "translateX(-50%) rotate(90deg)",
                  transformOrigin: "center",
                }}
              />
              <h3 className="text-[30px] leading-none brand-gradient">
                {item.title}
              </h3>
              <p className="mx-auto mt-6 max-w-[220px] text-[20px] leading-[1.45] text-white">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}