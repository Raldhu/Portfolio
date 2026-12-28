"use client";

import { TbBrandLeetcode, TbTrophy } from "react-icons/tb";
import { ACHIEVEMENTS } from "@/constants";
import { motion } from "framer-motion";

const ICONS = { award: TbTrophy, leetcode: TbBrandLeetcode };

function Achievements() {
  return (
    <div className="mt-20 pb-4">
      <h2 className="mb-10 text-center text-2xl font-semibold">Achievements</h2>
      <ul className="flex flex-wrap justify-center gap-x-16 gap-y-8">
        {ACHIEVEMENTS.map(({ icon, title, detail, link }) => {
          const Icon = ICONS[icon];
          return (
            <motion.li
              key={title}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.6 }}
              className="flex w-full items-center gap-4 sm:w-auto"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-4 border-neutral-800 text-3xl text-[#EB9E1A]">
                <Icon aria-hidden />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-neutral-400">
                  {detail}
                  {link && (
                    <>
                      {" "}
                      <a href={link} target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:underline">
                        View profile
                      </a>
                    </>
                  )}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export default Achievements;
