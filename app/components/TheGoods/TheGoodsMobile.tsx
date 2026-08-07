"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PortfolioItem from "../Portfolio/PortfolioItem";
import { projects } from "../../data/projects";

export default function TheGoodsMobile() {
  return (
    <section
      id="goods"
      className="
        px-4
        pt-[18px]
        pb-12
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        <div className="flex justify-center">
          <div
            className="
              grid
              grid-cols-2
              gap-x-[16px]
              gap-y-[28px]
            "
          >
            {projects.slice(0, 6).map((project) => (
              <PortfolioItem
                key={project.id}
                project={project}
              />
            ))}
          </div>
        </div>

        <div className="mt-[42px] flex justify-center">
          <Link
            href="/projects"
            className="
              flex
              items-center
              gap-2
              text-[12px]
              bg-clip-text
              text-transparent
              brand-gradient
              transition-all
              duration-300
              hover:gap-3
            "
          >
            More goodies
            <span>→</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}