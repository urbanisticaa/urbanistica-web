"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export default function NavbarMobile() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", esc);

    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      {/* NAVBAR */}

      <motion.nav
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: .45,
        }}
        className="
          fixed
          top-0
          left-0
          z-50
          w-full
          bg-black
          px-6
          py-5
          flex
          items-center
          justify-between
        "
      >
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          <Image
            src="/logo.png"
            alt="Urbanistica"
            width={130}
            height={40}
            priority
          />
        </button>

        <motion.button
          whileTap={{
            scale: .92,
          }}
          onClick={() => setMenuOpen(true)}
          className="text-white"
        >
          <Menu
            size={34}
            strokeWidth={1.6}
          />
        </motion.button>
      </motion.nav>

      <AnimatePresence>

        {menuOpen && (

          <>

            {/* Overlay */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setMenuOpen(false)}
              className="
                fixed
                inset-0
                z-[90]
                bg-black/35
                backdrop-blur-sm
              "
            />

            {/* Menu */}

            <motion.aside
              initial={{
                x: "100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "100%",
              }}
              transition={{
                duration: .45,
                ease: [0.22,1,0.36,1],
              }}
              className="
                fixed
                top-0
                right-0
                z-[100]
                h-screen
                w-full
                bg-[#F8F8F6]
                flex
                flex-col
                px-8
                pt-8
                pb-10
              "
            >

              {/* Top */}

              <div className="flex items-center justify-between">

                <Image
                  src="/fav.png"
                  alt="Urbanistica"
                  width={42}
                  height={42}
                />

                <motion.button
                  whileTap={{
                    scale:.9,
                  }}
                  onClick={() => setMenuOpen(false)}
                  className="text-black"
                >
                  <X
                    size={34}
                    strokeWidth={1.8}
                  />
                </motion.button>

              </div>

              {/* Center */}

              <div
                className="
                  flex-1
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-10
                "
              >

                {pathname === "/" ? (
                  <>

                    <ScrollLink
                      to="goods"
                      smooth
                      duration={800}
                      offset={-20}
                      onClick={() => setMenuOpen(false)}
                      className="
                        text-[34px]
                        leading-none
                        cursor-pointer
                        text-black
                      "
                    >
                      The Goods
                    </ScrollLink>

                    <ScrollLink
                      to="process"
                      smooth
                      duration={800}
                      offset={20}
                      onClick={() => setMenuOpen(false)}
                      className="
                        text-[34px]
                        leading-none
                        cursor-pointer
                        text-black
                      "
                    >
                      Process
                    </ScrollLink>

                    <ScrollLink
                      to="minds"
                      smooth
                      duration={800}
                      offset={20}
                      onClick={() => setMenuOpen(false)}
                      className="
                        text-[34px]
                        leading-none
                        cursor-pointer
                        text-black
                      "
                    >
                      Minds
                    </ScrollLink>

                    <ScrollLink
                      to="contact"
                      smooth
                      duration={800}
                      offset={20}
                      onClick={() => setMenuOpen(false)}
                      className="
                        text-[34px]
                        leading-none
                        cursor-pointer
                        text-black
                      "
                    >
                      Contact
                    </ScrollLink>

                  </>
                ) : (

                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="
                      text-[34px]
                      text-black
                    "
                  >
                    Back Home
                  </Link>

                )}
                              </div>

              {/* Bottom */}

              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >

                <motion.a
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  whileTap={{
                    scale: .96,
                  }}
                  className="
                    w-full
                    h-[58px]
                    flex
                    items-center
                    justify-center
                    border-2
                    text-[18px]
                    font-medium
                    bg-white
                    text-black
                    transition-all
                    duration-300
                  "
                  style={{
                    borderImage:
                      "linear-gradient(90deg,#A52E3F,#EE9E44,#94E3E7) 1",
                  }}
                >
                  Let's Work Together
                </motion.a>

                <div
                  className="
                    mt-14
                    flex
                    flex-col
                    items-center
                    text-center
                    text-black
                  "
                >

                  <a
                    href="mailto:hello@urbanistica.wtf"
                    className="
                      text-[17px]
                      hover:opacity-70
                      transition
                    "
                  >
                    hello@urbanistica.wtf
                  </a>

                  <a
                    href="tel:+38345484206"
                    className="
                      mt-8
                      text-[17px]
                      hover:opacity-70
                      transition
                    "
                  >
                    +383 45 848 206
                  </a>

                  <p
                    className="
                      mt-8
                      text-[17px]
                      leading-7
                    "
                  >
                    Str. 7 Shtatori 60
                    <br />
                    Gjilan, Kosovo
                  </p>

                </div>

                <div
                  className="
                    mt-12
                    flex
                    items-center
                    justify-center
                    gap-5
                  "
                >

                  <motion.a
                    whileHover={{
                      opacity: .75,
                    }}
                    href="https://www.behance.net/dionkrasniqi"
                    target="_blank"
                  >
                    <Image
                      src="/behance.png"
                      alt="Behance"
                      width={38}
                      height={38}
                    />
                  </motion.a>

                  <motion.a
                    whileHover={{
                      opacity: .75,
                    }}
                    href="https://instagram.com/urbanistica.wtf"
                    target="_blank"
                  >
                    <Image
                      src="/instagram.png"
                      alt="Instagram"
                      width={38}
                      height={38}
                    />
                  </motion.a>

                  <motion.a
                    whileHover={{
                      opacity: .75,
                    }}
                    href="https://www.linkedin.com/"
                    target="_blank"
                  >
                    <Image
                      src="/linkedin.png"
                      alt="LinkedIn"
                      width={38}
                      height={38}
                    />
                  </motion.a>

                  <motion.a
                    whileHover={{
                      opacity: .75,
                    }}
                    href="#"
                  >
                    <Image
                      src="/facebook.png"
                      alt="Facebook"
                      width={38}
                      height={38}
                    />
                  </motion.a>

                </div>

                <Image
                  src="/fav.png"
                  alt="Urbanistica"
                  width={42}
                  height={42}
                  className="mt-10"
                />

                <p
                  className="
                    mt-6
                    text-center
                    text-[13px]
                    text-neutral-500
                  "
                >
                  © 2023–2026{" "}
                  <span className="brand-gradient">
                    Urbanistica™
                  </span>
                </p>

              </div>

            </motion.aside>

          </>

        )}

      </AnimatePresence>

    </>
  );
}