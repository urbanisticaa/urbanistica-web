"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const packages = [
  {
    id: 1,
    image: "/proposal/starter.webp",
  },
  {
    id: 2,
    image: "/proposal/growth.webp",
  },
  {
    id: 3,
    image: "/proposal/scale.webp",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="px-8 pt-[70px] pb-[180px]"
    >
      <div className="mx-auto max-w-[1450px]">

        {/* Divider */}

        <div className="brand-gradient-bg h-[4px] w-full" />

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="
            brand-gradient
            mt-[90px]
            text-center
            text-[66px]
            leading-none
          "
        >
          Find the perfect plan
          <br />
          for your business.
        </motion.h2>

        {/* Subtitle */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6, delay: .1 }}
          className="
            mx-auto
            mt-8
            max-w-[900px]
            text-center
            text-[24px]
            font-light
            text-white
          "
        >
          Choose the package that fits your goals today,
          and scale whenever you're ready.
        </motion.p>

        {/* Packages */}

        <div
          className="
            mt-[120px]
            grid
            grid-cols-1
            gap-6
            lg:grid-cols-3
          "
        >
          {packages.map((pkg, index) => (

            <motion.div
              key={pkg.id}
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
                group
                overflow-hidden
              "
            >

              <Image
                src={pkg.image}
                alt=""
                width={564}
                height={814}
                className="
                  h-auto
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-[1.02]
                "
              />

            </motion.div>

          ))}
        </div>

      </div>
    </section>
  );
}