"use client";

import { motion } from "framer-motion";

export default function ProcessMobile() {
  const steps = [
    {
      number: "01",
      title: "Brief",
      description:
        "Uncovering your core goals and insights\nto establish a clear, strategic foundation.",
    },
    {
      number: "02",
      title: "Inspiration",
      description:
        "We make sure your brand is impossible\nto ignore and instantly recognized.",
    },
    {
      number: "03",
      title: "Design &\nDevelopment",
      description:
        "We build fluid digital products that\ncaptivate users and command attention.",
    },
    {
      number: "04",
      title: "Deploy",
      description:
        "We craft the concrete touchpoints that\npeople can hold, see, and experience.",
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[390px] px-[50px] py-[58px]">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            brand-gradient
            bg-clip-text
            text-[16px]
            leading-none
            tracking-[-0.02em]
            text-transparent
            font-normal
          "
        >
          Here’s how we make it happen!
        </motion.h2>

        <div className="mt-[22px]">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div
                className="h-[2px] w-full"
                style={{
                  background:
                    "linear-gradient(90deg, #A52E3F 0%, #EE9E44 50%, #94E3E7 100%)",
                }}
              />

              <div className="py-[10px]">
                <h3 className="whitespace-pre-line text-[14px] leading-[1.15] tracking-[-0.02em] text-black">
                  <span className="font-bold">{step.number}</span>
                  <span className="font-normal"> / {step.title}</span>
                </h3>

                <p
                  className="
                    mt-[17px]
                    whitespace-pre-line
                    text-[11px]
                    leading-[1.25]
                    font-light
                    tracking-[-0.01em]
                    text-black
                  "
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}

          <div
            className="h-[2px] w-full"
            style={{
              background:
                "linear-gradient(90deg, #A52E3F 0%, #EE9E44 50%, #94E3E7 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}