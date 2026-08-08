"use client";

import BeholdFeed from "../BeholdFeed";

export default function InstagramMobile() {
  return (
    <section className="w-full bg-black text-white">
      {/* Heading */}
      <h2
        className="
          mt-[24px]
          text-center
          text-[16px]
          leading-none
          font-normal
        "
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
          Follow our journey on Instagram
        </span>
      </h2>

      {/* Divider */}
      <div
        className="
          mx-auto
          mt-[10px]
          h-[2px]
          w-full
        "
        style={{
          background:
            "linear-gradient(90deg,#A52E3F 0%,#EE9E44 50%,#94E3E7 100%)",
        }}
      />

      {/* Instagram Feed */}
      <div
        className="
          mt-[14px]
          flex
          w-full
          justify-center
          overflow-hidden
        "
      >
        <div className="w-full max-w-[270px]">
          <BeholdFeed />
        </div>
      </div>
    </section>
  );
}