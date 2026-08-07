import React from "react";

export default function Process() {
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
        "We make sure your brand is impossible to ignore\nand instantly recognized.",
    },
    {
      number: "03",
      title: "Design & Development",
      description:
        "We build fluid digital products that captivate users\nand command attention.",
    },
    {
      number: "04",
      title: "Deploy",
      description:
        "We craft the concrete touchpoints that people \ncan hold, see, and experience.",
    },
  ];

  return (
    <section
      id="process"
      className="bg-white text-black py-32 px-6 md:px-12 lg:px-20 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="brand-gradient text-[48px] leading-none tracking-[-0.02em]">
            Here's how we make it happen!
          </h2>
        </div>

        <div>
          {steps.map((step) => (
            <div key={step.number} className="group/item">

              {/* Divider */}
              <div
                className="
                  h-[4px]
                  opacity-50
                  transition-opacity
                  duration-300
                  group-hover/item:opacity-100
                "
                style={{
                  background:
                    "linear-gradient(90deg, #A52E3F 0%, #EE9E44 50%, #94E3E7 100%)",
                }}
              />

              {/* Content */}
              <div className="grid grid-cols-12 items-center py-16">

                {/* Title */}
                <div className="col-span-12 lg:col-span-5">
                  <h3 className="text-[48px] leading-none tracking-[-0.02em]">
                    <span
                      className="
                        font-light
                        transition-all
                        duration-300
                        group-hover/item:font-medium
                      "
                    >
                      {step.number}
                    </span>

                    <span className="mx-3 font-lighter">
                      /
                    </span>

                    <span className="font-light">
                      {step.title}
                    </span>
                  </h3>
                </div>

                {/* Spacer */}
                <div className="hidden lg:block lg:col-span-3" />

                {/* Subtitle */}
                <div className="col-span-12 lg:col-span-4 flex justify-end mt-8 lg:mt-0">
                  <div className="w-[480px]">
                    <p className="whitespace-pre-line text-[18px] leading-8 text-neutral-700">
                      {step.description}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}