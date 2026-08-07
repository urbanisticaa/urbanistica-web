"use client";

import BeholdFeed from "../BeholdFeed";

export default function InstagramSection() {
  return (
    <section className="mt-20">

      <h2
        className="
          text-center
          text-[48px]
          leading-none
          tracking-[-0.03em]
          text-white
        "
      >
        Follow our journey on Instagram
      </h2>

      <div className="mt-16 max-w-[1450px] mx-auto">
        <BeholdFeed />
      </div>

    </section>
  );
}