"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const team = [
  {
    name: "Dion Krasniqi",
    role: "Graphic Designer",
    image: "/123.png",
  },
  {
    name: "Uratë Hoxha",
    role: "Content Creator",
    image: "/124.png",
  },
  {
    name: "Mia",
    role: "Trouble Maker",
    image: "/125.png",
  },
];

const milestones = [
  {
    year: "2023",
    title: "The Beginning",
    description:
      "Urbanistica takes its first steps as a creative vision.",
  },
  {
    year: "2024",
    title: "Urbanistica is Born",
    description:
      "Official launch of Urbanistica Creative Studio.",
  },
  {
    year: "2025",
    title: "A Bigger Vision",
    description:
      "Opening our first studio and building a creative environment.",
  },
  {
    year: "2026",
    title: "Growing Beyond Design",
    description:
      "Expanding into digital products, marketing systems, and stronger partnerships.",
  },
];

export default function MindsMobile() {
  return (
    <section className="w-full bg-black text-white">
      <div className="mx-auto w-full max-w-[390px] px-[35px] pt-[48px] pb-[55px]">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-[16px] leading-none font-normal"
        >
          <span
            className="
              inline-block
              w-fit
              brand-gradient
              bg-clip-text
              text-transparent
            "
          >
            Meet the minds behind everything
          </span>
        </motion.h2>

        {/* Team */}
        <div className="mt-[20px]">
          <div className="mx-auto w-[226px] space-y-[15px]">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="flex items-center"
              >
                {/* Profile image */}
                <div className="relative h-[118px] w-[104px] shrink-0 overflow-hidden bg-[#D9D9D9]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="104px"
                  />
                </div>

                {/* Member information */}
                <div className="ml-[16px] shrink-0">
                  <h3 className="text-[16px] leading-none font-normal">
                    <span
                      className="
                        inline-block
                        w-fit
                        brand-gradient
                        bg-clip-text
                        text-transparent
                      "
                    >
                      {member.name}
                    </span>
                  </h3>

                  <p className="mt-[3px] text-[10px] leading-none font-normal text-white">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Mindset */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-[40px]"
        >
          <h3
            className="
              text-[28px]
              leading-[0.95]
              tracking-[-0.04em]
              font-regular
              text-white
            "
          >
            Our
            <br />
            Mindset
          </h3>

          <div
            className="
              mt-[16px]
              text-[10px]
              leading-[1.25]
              font-light
              text-white
            "
          >
            <p>
              We are not here to make things look good. We are here to make
              things matter. At Urbanistica, we believe every brand has a
              story, but only the ones built with intention are remembered.
            </p>

            <p className="mt-[10px]">
              We mix design, technology and strategy to turn ideas into
              experiences that people notice, trust, and connect with.
            </p>

            <p className="mt-[10px]">
              We question the obvious, challenge the ordinary, and obsess
              over the details most people never see.
            </p>

            <p className="mt-[10px]">
              Because the difference between something average and something
              unforgettable is rarely a big move. It is thousands of small
              decisions made correctly.
            </p>

            <p className="mt-[10px]">
              We think deeply. Create boldly. Build with purpose.
            </p>

            <p className="mt-[10px]">
              <span
                className="
                  inline-block
                  w-fit
                  brand-gradient
                  bg-clip-text
                  text-transparent
                "
              >
                That's the Urbanistica way.
              </span>
            </p>
          </div>

          {/* Divider */}
          <div
            className="mt-[14px] h-[2px] w-full"
            style={{
              background:
                "linear-gradient(90deg,#A52E3F 0%,#EE9E44 50%,#94E3E7 100%)",
            }}
          />
        </motion.div>

        {/* Milestones */}
        <div className="mt-[14px]">
          <h3 className="text-[10px] leading-none font-semibold text-white">
            Milestones
          </h3>

          <div className="mt-[16px] grid grid-cols-2 gap-x-[20px] gap-y-[25px]">
            {milestones.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
              >
                {/* Year */}
                <h4 className="text-[16px] leading-none font-semibold">
                  <span
                    className="
                      inline-block
                      w-fit
                      bg-[linear-gradient(90deg,#A52E3F_0%,#C95B42_28%,#EE9E44_58%,#C7C86E_78%,#94E3E7_100%)]
                      bg-clip-text
                      text-transparent
                    "
                  >
                    {item.year}
                  </span>
                </h4>

                {/* Small divider */}
                <div
                  className="mt-[5px] h-[1px] w-full"
                  style={{
                    background:
                      "linear-gradient(90deg,#A52E3F 0%,#EE9E44 55%,#94E3E7 100%)",
                  }}
                />

                {/* Subtitle */}
                <h5 className="mt-[5px] text-[12px] leading-[1.05] font-semibold text-white">
                  {item.title}
                </h5>

                {/* Description */}
                <p className="mt-[4px] text-[10px] leading-[1.2] font-normal text-white/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}