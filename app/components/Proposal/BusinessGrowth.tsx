"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Strategy first",
    description:
      "Every project begins with a clear strategy focused on your business goals and long-term growth.",
  },
  {
    title: "Creative Vision",
    description:
      "From graphics to videos, every piece of content is designed to capture attention and strengthen your brand identity.",
  },
  {
    title: "Real Results",
    description:
      "We focus on measurable results that increase visibility, generate leads, and help your business grow consistently.",
  },
  {
    title: "Growth Partner",
    description:
      "We work as an extension of your team, providing continuous support to help your brand move forward.",
  },
];

export default function BusinessGrowth() {
  return (
    <section className="px-8 pb-[180px]">

      <div className="mx-auto max-w-[1450px]">

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="
            brand-gradient
            text-center
            text-[48px]
            leading-none
          "
        >
          Built for businesses that want to grow
        </motion.h2>

        <div
          className="
            mt-[110px]
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
          "
        >

                      {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: .6,
                delay: index * .08,
              }}
              className="
                relative
                flex
                flex-col
                items-center
                px-8
                text-center
              "
            >

              {/* Vertical Divider */}

              {index !== items.length - 1 && (

                <div
                  className="
                    absolute
                    right-0
                    top-1/2
                    hidden
                    h-[222px]
                    w-[4px]
                    -translate-y-1/2
                    xl:block
                    brand-gradient-bg
                  "
                />

              )}

              <h3
                className="
                  brand-gradient
                  text-[30px]
                  leading-none
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-10
                  max-w-[240px]
                  text-[20px]
                  leading-[1.45]
                  text-white
                "
              >
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>

              </div>

    </section>
  );
}