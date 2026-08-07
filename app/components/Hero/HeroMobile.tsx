"use client";

import { motion } from "framer-motion";

export default function HeroMobile() {
  return (
    <section
      className="
        pt-[108px]
        pb-10
        px-4
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: .8,
        }}
        className="text-center"
      >
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: .8,
            delay: .15,
          }}
          className="
            brand-gradient
            mx-auto
            max-w-[305px]
            text-[20px]
            leading-[1.15]
            tracking-[-0.03em]
          "
        >
          Bringing a new standard of design
          <br />
          and marketing to your business.
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: .8,
            delay: .3,
          }}
          className="
            mx-auto
            mt-[14px]
            whitespace-nowrap
            text-[7px]
            font-light
            leading-none
            text-white/70
          "
        >
          Urbanistica is a creative agency helping companies stand out and own the market.
        </motion.p>
      </motion.div>
    </section>
  );
}