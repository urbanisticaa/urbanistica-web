"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";

export default function Navbar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY;

      if (currentScrollY < 20) {
        setVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      if (difference > 50) {
        setVisible(false);
        setLastScrollY(currentScrollY);
      }

      if (difference < -20) {
        setVisible(true);
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "";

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

    window.addEventListener(
      "keydown",
      esc
    );

    return () =>
      window.removeEventListener(
        "keydown",
        esc
      );
  }, []);

  return (
    <>
      <motion.nav
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: visible ? 0 : -120,
        }}
        transition={{
          duration: 0.35,
          ease: "easeInOut",
        }}
        className="
          fixed
          top-0
          left-0
          z-50
          w-full
          bg-black
          px-10
          py-8
          flex
          items-center
          justify-between
        "
      >
        <motion.div
          whileHover={{ opacity: 0.75 }}
          className="cursor-pointer"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          <Image
            src="/logo.png"
            alt="Urbanistica"
            width={145}
            height={45}
            priority
          />
        </motion.div>

        <div
          className="
            hidden
            md:flex
            items-center
            gap-12
            text-sm
            text-white
          "
        >
          {pathname === "/" ? (
  <>
          <ScrollLink
            to="goods"
            smooth={true}
            duration={900}
            offset={-10}
            spy={true}
            className="cursor-pointer hover:opacity-60 transition"
          >
            The Goods
          </ScrollLink>

          <ScrollLink
            to="process"
            smooth={true}
            duration={900}
            offset={20}
            spy={true}
            className="cursor-pointer hover:opacity-60 transition"
          >
            Process
          </ScrollLink>

          <ScrollLink
            to="minds"
            smooth={true}
            duration={900}
            offset={20}
            spy={true}
            className="cursor-pointer hover:opacity-60 transition"
          >
            Minds
          </ScrollLink>

          <ScrollLink
            to="contact"
            smooth={true}
            duration={900}
            offset={20}
            spy={true}
            className="cursor-pointer hover:opacity-60 transition"
          >
            Contact
          </ScrollLink>
        </>
      ) : (
        <Link
          href="/"
          className="hover:opacity-60 transition"
        >
          ← Back Home
        </Link>
      )}

          <motion.button
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() =>
              setMenuOpen(true)
            }
          >
            <Menu
              size={26}
              strokeWidth={1.5}
            />
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <>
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
              onClick={() =>
                setMenuOpen(false)
              }
              className="
                fixed
                inset-0
                z-[60]
                bg-black/30
                backdrop-blur-sm
              "
            />

            <motion.aside
              initial={{
                x: 420,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: 420,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 28,
              }}
              className="
                fixed
                top-0
                right-0
                z-[70]
                h-screen
                w-[320px]
                bg-[#F8F8F6]
                px-8
                py-8
                flex
                flex-col
              "
            >
                            {/* Close */}

              <div className="flex justify-start">

                <motion.button
                  whileHover={{
                    rotate: 90,
                    scale: 1.08,
                  }}
                  whileTap={{
                    scale: 0.92,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  onClick={() => setMenuOpen(false)}
                  className="text-black"
                >
                  <X
                    size={34}
                    strokeWidth={1.7}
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
                "
              >

                {/* CTA */}

                <motion.a
  href="/#contact"
  onClick={() => setMenuOpen(false)}
  
  whileTap={{
    scale: 0.98,
  }}
  className="
    w-[220px]
    h-[48px]
    flex
    items-center
    justify-center
    bg-white
    text-black
    text-[18px]
    border-2
    transition-all
    duration-300
    hover:bg-black
    hover:text-white
  "
  style={{
    borderImage:
      "linear-gradient(90deg,#A52E3F,#EE9E44,#94E3E7) 1",
  }}
>
  Let's Work Together
</motion.a>

                {/* Contact */}

                <div
                  className="
                    mt-20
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
                      text-[18px]
                      leading-none
                      hover:opacity-70
                      transition
                    "
                  >
                    hello@urbanistica.wtf
                  </a>

                  <a
                    href="tel:+38345484206"
                    className="
                      mt-12
                      text-[18px]
                      leading-none
                      hover:opacity-70
                      transition
                    "
                  >
                    +383 45 848 206
                  </a>

                  <p
                    className="
                      mt-12
                      text-[18px]
                      leading-[1.5]
                    "
                  >
                    Str. 7 Shtatori 60
                    <br />
                    Gjilan, Kosovo
                  </p>

                </div>

              </div>

              {/* Bottom */}

              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >

                              {/* Social */}

              <div
                className="
                  flex
                  items-center
                  justify-center
                  gap-5
                "
              >

                <motion.a
                  whileHover={{ opacity: 0.75 }}
                  href="https://www.behance.net/dionkrasniqi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/behance.png"
                    alt="Behance"
                    width={42}
                    height={42}
                  />
                </motion.a>

                <motion.a
                  whileHover={{ opacity: 0.75 }}
                  href="https://instagram.com/urbanistica.wtf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/instagram.png"
                    alt="Instagram"
                    width={42}
                    height={42}
                  />
                </motion.a>

                <motion.a
                  whileHover={{ opacity: 0.75 }}
                  href="https://www.linkedin.com/search/results/all/?keywords=Urbanistica&origin=ENTITY_SEARCH_HOME_HISTORY&heroEntityKey=urn%3Ali%3Aorganization%3A107060963"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/linkedin.png"
                    alt="LinkedIn"
                    width={42}
                    height={42}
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
                    width={42}
                    height={42}
                  />
                </motion.a>

              </div>

              {/* Logo */}

              <Image
                src="/fav.png"
                alt="Urbanistica"
                width={42}
                height={42}
                className="mt-14"
              />

              {/* Copyright */}

              <p
                className="
                  mt-8
                  text-center
                  text-[14px]
                  leading-6
                  text-neutral-600
                "
              >
                © 2023–2026{" "}

                <span className="brand-gradient font-medium">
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