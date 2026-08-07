"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
          y: -20,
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
          flex
          w-full
          items-center
          justify-between
          bg-black
          px-4
          py-5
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
            width={125}
            height={38}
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
            size={30}
            strokeWidth={1.8}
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

            {/* PANEL */}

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
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                fixed
                right-0
                top-0
                z-[100]
                flex
                h-screen
                w-full
                flex-col
                bg-white
                px-4
                pt-7
                pb-8
              "
            >

              {/* HEADER */}

              <div className="flex items-center justify-between">

                <Image
                  src="/fav.png"
                  alt="Urbanistica"
                  width={38}
                  height={38}
                />

                <motion.button
                  whileTap={{
                    scale: .92,
                  }}
                  onClick={() => setMenuOpen(false)}
                  className="text-black"
                >
                  <X
                    size={30}
                    strokeWidth={1.8}
                  />
                </motion.button>

              </div>

              {/* MENU */}
                            <div
                className="
                  flex-1
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-[48px]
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
                        cursor-pointer
                        text-[22px]
                        leading-none
                        text-black
                        transition-opacity
                        duration-300
                        hover:opacity-60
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
                        cursor-pointer
                        text-[22px]
                        leading-none
                        text-black
                        transition-opacity
                        duration-300
                        hover:opacity-60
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
                        cursor-pointer
                        text-[22px]
                        leading-none
                        text-black
                        transition-opacity
                        duration-300
                        hover:opacity-60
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
                        cursor-pointer
                        text-[22px]
                        leading-none
                        text-black
                        transition-opacity
                        duration-300
                        hover:opacity-60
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
                      text-[22px]
                      text-black
                      transition-opacity
                      duration-300
                      hover:opacity-60
                    "
                  >
                    Back Home
                  </Link>

                )}

              </div>

              {/* BOTTOM */}

              <div
                className="
                  mt-16
                  flex
                  w-full
                  flex-col
                  items-center
                "
              >

                <motion.a
                  whileTap={{
                    scale: .97,
                  }}
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="
                    flex
                    h-[52px]
                    w-full
                    max-w-[320px]
                    items-center
                    justify-center
                    border-2
                    bg-white
                    text-[15px]
                    font-medium
                    text-black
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
                    mt-[60px]
                    flex
                    flex-col
                    items-center
                    text-center
                  "
                >                  <a
                    href="mailto:hello@urbanistica.wtf"
                    className="
                      text-[15px]
                      text-black
                      transition-opacity
                      duration-300
                      hover:opacity-60
                    "
                  >
                    hello@urbanistica.wtf
                  </a>

                  <a
                    href="tel:+38345484206"
                    className="
                      mt-[15px]
                      text-[15px]
                      text-black
                      transition-opacity
                      duration-300
                      hover:opacity-60
                    "
                  >
                    +383 45 848 206
                  </a>

                  <p
                    className="
                      mt-[15px]
                      text-[15px]
                      leading-[1.5]
                      text-black
                    "
                  >
                    Str. 7 Shtatori 60
                    <br />
                    Gjilan, Kosovo
                  </p>

                </div>

                <div
                  className="
                    mt-[50px]
                    flex
                    items-center
                    justify-center
                    gap-6
                  "
                >

                  <motion.a
                    whileHover={{
                      opacity: .7,
                    }}
                    href="https://www.behance.net/dionkrasniqi"
                    target="_blank"
                  >
                    <Image
                      src="/behance.png"
                      alt="Behance"
                      width={30}
                      height={30}
                    />
                  </motion.a>

                  <motion.a
                    whileHover={{
                      opacity: .7,
                    }}
                    href="https://instagram.com/urbanistica.wtf"
                    target="_blank"
                  >
                    <Image
                      src="/instagram.png"
                      alt="Instagram"
                      width={30}
                      height={30}
                    />
                  </motion.a>

                  <motion.a
                    whileHover={{
                      opacity: .7,
                    }}
                    href="https://www.linkedin.com/"
                    target="_blank"
                  >
                    <Image
                      src="/linkedin.png"
                      alt="LinkedIn"
                      width={30}
                      height={30}
                    />
                  </motion.a>

                  <motion.a
                    whileHover={{
                      opacity: .7,
                    }}
                    href="#"
                  >
                    <Image
                      src="/facebook.png"
                      alt="Facebook"
                      width={30}
                      height={30}
                    />
                  </motion.a>

                </div>

                <Image
                  src="/fav.png"
                  alt="Urbanistica"
                  width={36}
                  height={36}
                  className="mt-[45px]"
                />

                <p
                  className="
                    mt-5
                    text-center
                    text-[12px]
                    text-neutral-500
                  "
                >
                  © 2023–2026{" "}
                  <span className="brand-gradient">
                    Urbanistica™
                  </span>
                </p>

              </div>            </motion.aside>

          </>

        )}

      </AnimatePresence>

    </>
  );
}