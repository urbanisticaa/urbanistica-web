"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full pt-[110px]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto w-full max-w-5xl text-center"
      >
        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="
            text-[66px]
            leading-[1.15]
            font-normal
            tracking-tight
          "
        >
          <span className="brand-gradient">
            Bringing a new standard of design
          </span>

          <br />

          <span className="brand-gradient">
            and marketing to your business.
          </span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="
            mt-6
            mb-[100px]
            text-[20px]
            leading-[1.3]
            font-extralight
            text-white
          "
        >
          Urbanistica is a creative agency helping companies stand out and
          own the market.
        </motion.p>
      </motion.div>
    </section>
  );
}