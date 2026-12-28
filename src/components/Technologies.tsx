"use client";

import type { IconType } from "react-icons";
import { BiLogoMongodb } from "react-icons/bi";
import { FaJava, FaNodeJs } from "react-icons/fa";
import { RiReactjsLine } from "react-icons/ri";
import {
  SiAndroid,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiJetpackcompose,
  SiKotlin,
  SiKtor,
  SiPostgresql,
  SiPython,
  SiSqlite,
  SiTypescript,
} from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";
import { SKILLS } from "@/constants";
import { motion, type Variants } from "framer-motion";

const iconVariants = (duration: number): Variants => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

interface Tile {
  name: string;
  Icon: IconType;
  color: string;
  /** Seconds the tile takes to float up or down. */
  duration: number;
}

const ROWS: Tile[][] = [
  [
    { name: "Kotlin", Icon: SiKotlin, color: "text-[#7F52FF]", duration: 2.5 },
    { name: "Java", Icon: FaJava, color: "text-[#F4470B]", duration: 3 },
    { name: "Android", Icon: SiAndroid, color: "text-[#3DDC84]", duration: 5 },
    { name: "Jetpack Compose", Icon: SiJetpackcompose, color: "text-[#4285F4]", duration: 2 },
    { name: "Firebase", Icon: SiFirebase, color: "text-[#FFCA28]", duration: 6 },
  ],
  [
    { name: "Python", Icon: SiPython, color: "text-[#4B8BBE]", duration: 2.5 },
    { name: "FastAPI", Icon: SiFastapi, color: "text-[#12A594]", duration: 3 },
    { name: "Ktor", Icon: SiKtor, color: "text-[#C084FC]", duration: 2 },
    { name: "TypeScript", Icon: SiTypescript, color: "text-[#3178C6]", duration: 5 },
    { name: "React", Icon: RiReactjsLine, color: "text-[#59C9F1]", duration: 6 },
  ],
  [
    { name: "Node.js", Icon: FaNodeJs, color: "text-[#7FC728]", duration: 2.5 },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "text-[#6A9FD4]", duration: 3 },
    { name: "SQLite", Icon: SiSqlite, color: "text-[#44A8DC]", duration: 2 },
    { name: "MongoDB", Icon: BiLogoMongodb, color: "text-[#00E661]", duration: 5 },
    { name: "C++", Icon: TbBrandCpp, color: "text-[#4F8FCF]", duration: 6 },
    { name: "Git", Icon: SiGit, color: "text-[#F05032]", duration: 3.5 },
  ],
];

function Technologies() {
  return (
    <div className="border-neutral-800 pb-24">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h1>

      {ROWS.map((row) => (
        <motion.div
          key={row[0].name}
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 1.5 }}
          className="flex flex-wrap items-center justify-center gap-4 py-3"
        >
          {row.map(({ name, Icon, color, duration }) => (
            <motion.div
              key={name}
              variants={iconVariants(duration)}
              initial="initial"
              animate="animate"
              title={name}
              className="rounded-2xl border-4 border-neutral-800 p-4"
            >
              <Icon role="img" aria-label={name} className={`text-7xl ${color}`} />
            </motion.div>
          ))}
        </motion.div>
      ))}

      <dl className="mx-auto mt-16 grid max-w-5xl gap-x-16 gap-y-10 md:grid-cols-2">
        {SKILLS.map(({ group, skills }) => (
          <motion.div
            key={group}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.6 }}
          >
            <dt className="mb-4 text-xl font-semibold">{group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-300">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}

export default Technologies;
