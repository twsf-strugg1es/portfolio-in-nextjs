"use client";

import { personalInfo } from "@/lib/projects";
import { motion } from "framer-motion";
import SkillBadge from "@/components/SkillBadge";
import Link from "next/link";

export default function HeroSection() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center py-24"
    >
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
        Hi, I&apos;m {personalInfo.name}
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl">
        {personalInfo.university}
      </p>
      <div className="flex flex-wrap justify-center gap-3 max-w-3xl mb-12">
        {personalInfo.skills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>

      <div className="flex gap-6">
        <Link href="/projects" className="bg-blue-600 text-white font-medium text-lg px-8 py-3 rounded-full hover:bg-blue-700 transition-colors shadow-md">
          Projects
        </Link>
        <Link href="/contact" className="border-2 border-blue-600 text-blue-600 font-medium text-lg px-8 py-3 rounded-full hover:bg-blue-50 transition-colors shadow-sm">
          Contact
        </Link>
      </div>
    </motion.section>
  );
}
