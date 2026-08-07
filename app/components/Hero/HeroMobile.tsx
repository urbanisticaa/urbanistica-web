"use client";

import { motion } from "framer-motion";

export default function HeroMobile() {
  return (
    <section
      className="
        pt-[110px]
        px-4
        pb-12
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
            y: 25,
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
            max-w-[360px]
            text-[24px]
            leading-[1.08]
            tracking-[-0.04em]
          "
        >
          Bringing a new standard of design
<br />
and marketing to your business.
        </motion.h1>

        <motion.p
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
            delay: .3,
          }}
          className="
            mx-auto
            mt-4
            max-w-[285px]
            text-[12px]
            leading-[1.45]
            font-light
            text-white/70
          "
        >
          Urbanistica is a creative agency helping companies stand out and own the market.
        </motion.p>
      </motion.div>
    </section>
  );
}