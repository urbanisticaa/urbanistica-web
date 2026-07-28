"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black pt-[180px] pb-[120px]">

      <div className="mx-auto flex max-w-[1450px] flex-col items-center px-8">

        {/* Title */}

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            brand-gradient
            text-center
            text-[66px]
            leading-[1.05]
            tracking-[-0.03em]
          "
        >
          We don't just post.
          <br />
          We build brands that sell.
        </motion.h1>

        {/* Subtitle */}

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .15, duration: .8 }}
          className="
            mt-12
            max-w-[980px]
            text-center
            text-[24px]
            font-light
            leading-[1.4]
            text-white
          "
        >
          Every post, story, and campaign is backed by strategy,
          creativity, and data, helping your business attract the
          right audience, build trust, and generate real growth.
        </motion.p>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .3 }}
          className="mt-[72px] flex items-center gap-[110px]"
        >
                      <a
            href="#pricing"
            className="
              flex
              h-[73px]
              w-[270px]
              items-center
              justify-center
              bg-white
              text-[25px]
              font-medium
              text-black
              transition-all
              duration-300
              hover:scale-[1.02]
            "
          >
            Start Your Growth
          </a>

          <a
            href="#pricing"
            className="
              flex
              h-[73px]
              w-[270px]
              items-center
              justify-center
              border-2
              border-[#A52E3F]
              text-[25px]
              font-medium
              transition-all
              duration-300
              hover:scale-[1.02]
            "
          >
            <span className="brand-gradient">
              Compare Plans
            </span>
          </a>

        </motion.div>

        {/* Divider */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .45 }}
          className="
            mt-[120px]
            h-[4px]
            w-full
            rounded-full
            brand-gradient-bg
          "
        />

      </div>

          </section>
  );
}