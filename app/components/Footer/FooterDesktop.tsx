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
    href: "https://www.linkedin.com/search/results/all/?keywords=Urbanistica&origin=ENTITY_SEARCH_HOME_HISTORY&heroEntityKey=urn%3Ali%3Aorganization%3A107060963",
    icon: "/linkedin.png",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/urbanistica.wtf",
    icon: "/facebook.png",
  },
];

export default function Footer() {
  return (
    <footer className="bg-black py-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Socials */}
        <div className="flex items-center gap-5">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity duration-300 hover:opacity-75"
            >
              <Image
                src={social.icon}
                alt={social.name}
                width={28}
                height={28}
                draggable={false}
              />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="mt-4 text-[14px] text-[#B8B8B8] font-light">
          © 2023–2026{" "}
          <span className="brand-gradient font-medium">
            Urbanistica™
          </span>
        </p>

        {/* Logo */}
        <Image
          src="/fav.png"
          alt="Urbanistica"
          width={34}
          height={34}
          className="mt-5"
          draggable={false}
        />
      </div>
    </footer>
  );
}