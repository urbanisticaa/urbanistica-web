"use client";

import Image from "next/image";

const socials = [
  {
    name: "Behance",
    href: "https://www.behance.net/dionkrasniqi",
    icon: "/behance.png",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/urbanistica.wtf",
    icon: "/instagram.png",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/search/results/all/?keywords=Urbanistica",
    icon: "/linkedin.png",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/urbanistica.wtf",
    icon: "/facebook.png",
  },
];

export default function FooterMobile() {
  return (
    <footer className="w-full bg-black text-white">
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[390px]
          flex-col
          items-center
          px-[20px]
          pt-[16px]
          pb-[18px]
        "
      >
        {/* Social Icons */}
        <div className="flex items-center justify-center gap-[10px]">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="
                flex
                h-[31px]
                w-[31px]
                items-center
                justify-center
                transition-opacity
                duration-300
                hover:opacity-75
              "
            >
              <Image
                src={social.icon}
                alt={social.name}
                width={31}
                height={31}
                className="h-[31px] w-[31px] object-contain"
                draggable={false}
              />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          className="
            mt-[14px]
            text-center
            text-[15px]
            leading-none
            font-light
            text-[#B8B8B8]
          "
        >
          © 2023–2026{" "}
          <span
            className="
              inline-block
              w-fit
              brand-gradient
              bg-clip-text
              font-medium
              text-transparent
            "
          >
            Urbanistica™
          </span>
        </p>

        {/* Logo */}
        <Image
          src="/fav.png"
          alt="Urbanistica"
          width={22}
          height={25}
          className="
            mt-[14px]
            h-[25px]
            w-[22px]
            object-contain
          "
          draggable={false}
        />
      </div>
    </footer>
  );
}