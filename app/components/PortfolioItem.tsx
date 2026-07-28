"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "../data/projects";

interface PortfolioItemProps {
  project: Project;
}

export default function PortfolioItem({
  project,
}: PortfolioItemProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block group"
    >
      <motion.div
        whileHover="hover"
        initial="rest"
        animate="rest"
        className="overflow-hidden"
      >
        <motion.div
          variants={{
            rest: {
              scale: 1,
            },
            hover: {
              scale: 1.035,
            },
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            aspect-square
            overflow-hidden
            bg-neutral-900
          "
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width:768px) 100vw,
                   (max-width:1280px) 50vw,
                   33vw"
            className="object-cover"
          />

          <motion.div
            variants={{
              rest: {
                opacity: 0,
              },
              hover: {
                opacity: 0.12,
              },
            }}
            transition={{
              duration: 0.4,
            }}
            className="
              absolute
              inset-0
              bg-black
            "
          />
        </motion.div>

        <motion.h3
          variants={{
            rest: {
              y: 0,
            },
            hover: {
              y: -6,
            },
          }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-5
            text-[26px]
            leading-none
            font-normal
            text-white
          "
        >
          {project.title}
        </motion.h3>
      </motion.div>
    </Link>
  );
}