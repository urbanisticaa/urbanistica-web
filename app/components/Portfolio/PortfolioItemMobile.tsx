"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "../../data/projects";

interface PortfolioItemProps {
  project: Project;
}

export default function PortfolioItemMobile({
  project,
}: PortfolioItemProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block w-[124px]"
    >
      <motion.div
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.2 }}
      >
        <div
          className="
            relative
            w-[124px]
            h-[124px]
            overflow-hidden
            bg-neutral-900
          "
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="124px"
            className="object-cover"
          />
        </div>

        <h3
          className="
            mt-[11px]
            w-[124px]
            text-[10px]
            leading-none
            text-white
            text-left
          "
        >
          {project.title}
        </h3>
      </motion.div>
    </Link>
  );
}