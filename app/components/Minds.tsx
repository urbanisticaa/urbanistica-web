"use client";

import Image from "next/image";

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
      "Urbanistica takes its\nfirst steps as a\n creative vision.",
  },
  {
    year: "2024",
    title: "Urbanistica is Born",
    description:
      "Official launch of\n Urbanistica Creative \nStudio.",
  },
  {
    year: "2025",
    title: "A Bigger Vision",
    description:
      "Opening our first\n studio and building a\n creative environment.",
  },
  {
    year: "2026",
    title: "Growing Beyond Design",
    description:
      "Expanding into digital products,\n marketing systems, and\n stronger partnerships.",
  },
];

export default function Minds() {
  return (
    <section
      id="minds"
      className="bg-black text-white py-32"
    >
      <div className="max-w-[1500px] mx-auto px-8">

        {/* Heading */}

        <h2
          className="
            text-center
            text-[56px]
            leading-[1.15]
            pb-2
            tracking-[-0.04em]
            brand-gradient
          "
        >
          Meet the minds behind everything
        </h2>

        {/* Team */}

        <div
          className="
            mt-24
            grid
            grid-cols-1
            md:grid-cols-3
            gap-14
          "
        >
          {team.map((member, index) => (
            <div key={index}>

              {member.image ? (

                <div className="overflow-hidden">
  <Image
    src={member.image}
    alt={member.name}
    width={450}
    height={520}
    className="
      w-full
      aspect-[0.78]
      object-cover
      transition-transform
      duration-500
      ease-out
      hover:scale-[1.03]
    "
  />
</div>

              ) : (

                <div
                  className="
                    w-full
                    aspect-[0.78]
                    bg-[#D9D9D9]
                  "
                />

              )}

              <h3
                className="
                  mt-7
                  text-[42px]
                  leading-none
                  brand-gradient
                "
              >
                {member.name}
              </h3>

              <p
                className="
                  mt-2
                  text-[22px]
                  text-white
                  font-light
                "
              >
                {member.role}
              </p>

            </div>
          ))}
        </div>

                {/* Mindset */}

        <div
          className="
            mt-32
            grid
            grid-cols-12
            gap-20
            items-start
          "
        >

          {/* Left */}

          <div className="col-span-12 lg:col-span-3">

            <h3
              className="
                text-[50px]
                font-medium
                text-white
              "
            >
              Our 
              <br />
              Mindset
            </h3>

          </div>

          {/* Right */}

          <div className="col-span-12 lg:col-span-9">

            <div
              className="
                space-y-8
                text-[24px]
                leading-[2]
                font-light
                text-white/90
              "
            >

              <p>
                We are not here to make things look good.
                We are here to make things matter.
                At Urbanistica, we believe every brand
                has a story, but only the ones built
                with intention are remembered.
              </p>

              <p>
                We mix design, technology and strategy
                to turn ideas into experiences that
                people notice, trust and connect with.
              </p>

              <p>
                We question the obvious,
                challenge the ordinary,
                and obsess over the details
                most people never see.
              </p>

              <p>
                Because the difference between
                something average and something
                unforgettable is rarely one big move.
                It is thousands of small decisions
                made correctly.
              </p>

              <p>
                We think deeply.
                Create boldly.
                Build with purpose.
              </p>

              <p className="brand-gradient">
                That's the Urbanistica way.
              </p>

            </div>

            <div
              className="mt-14 h-[2px] w-[140%] -ml-[36%]"
              style={{
                background:
                  "linear-gradient(90deg,#A52E3F 0%,#EE9E44 50%,#94E3E7 100%)",
              }}
            />

          </div>

        </div>

        {/* Milestones */}

        <div className="mt-20">

          <h3
            className="
              text-[22px]
              font-medium
              text-white
            "
          >
            Milestones
          </h3>

          <div
            className="
              mt-16
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-4
              gap-14
            "
          >

                    {milestones.map((item, index) => (
  <div key={item.year}>

    <h4
      className="
        text-[56px]
        leading-[0.95]
        tracking-[-0.04em]
        bg-[linear-gradient(90deg,#A52E3F_0%,#C95B42_28%,#EE9E44_58%,#C7C86E_78%,#94E3E7_100%)]
        bg-clip-text
        text-transparent
      "
    >
      {item.year}
    </h4>

    {index === 0 && (
      <div
        className="mt-3 mb-4 h-[2px] w-[154px]"
        style={{
          background:
            "linear-gradient(90deg,#A52E3F 0%,#EE9E44 55%,#94E3E7 100%)",
        }}
      />
    )}

    {index === 1 && (
      <div
        className="mt-3 mb-4 h-[2px] w-[200px]"
        style={{
          background:
            "linear-gradient(90deg,#A52E3F 0%,#EE9E44 55%,#94E3E7 100%)",
        }}
      />
    )}

    {index === 2 && (
      <div
        className="mt-3 mb-4 h-[2px] w-[160px]"
        style={{
          background:
            "linear-gradient(90deg,#A52E3F 0%,#EE9E44 55%,#94E3E7 100%)",
        }}
      />
    )}

    {index === 3 && (
      <div
        className="mt-3 mb-4 h-[2px] w-[254px]"
        style={{
          background:
            "linear-gradient(90deg,#A52E3F 0%,#EE9E44 55%,#94E3E7 100%)",
        }}
      />
    )}

    <h5
      className="
        text-[23px]
        font-medium
        leading-tight
      "
    >
      {item.title}
    </h5>

    <p
      className="
        mt-2
        text-[20px]
        leading-7
        text-white/75
        whitespace-pre-line
      "
    >
      {item.description}
    </p>

  </div>
))}

          </div>

        </div>

      </div>

    </section>
  );
}