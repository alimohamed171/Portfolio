"use client";
import { motion } from "motion/react";
import Image from "next/image";
export function Portrait() {
  return (
    <motion.figure
      initial={false}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.4 }}
    >
      <Image
        src="/ali.webp"
        width={960}
        height={1059}
        unoptimized
        priority
        alt="Ali Mohamed Mahmoud"
      />
    </motion.figure>
  );
}
