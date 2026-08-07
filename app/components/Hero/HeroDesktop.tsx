"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative px-8 pt-[180px] pb-[80px]"
    >

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl mx-auto text-center"
      >

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[66px] leading-[1.15] font-normal tracking-tight bg-clip-text text-transparent brand-gradient"
        >
          Bringing a new standard of design
          <br />
          and marketing to your business.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-[20px] leading-[1.3] font-extralight text-white"
        >
          Urbanistica is a creative agency helping companies stand out and own
          the market.
        </motion.p>

      </motion.div>

    </section>
  );
}