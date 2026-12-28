"use client";

import Image from "next/image";
import Achievements from "@/components/Achievements";
import { APP_ICONS } from "@/components/appIcons";
import { EXPERIENCES } from "@/constants";
import { motion } from "framer-motion";

function Experience() {
  return (
    <div className="pb-4">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Experience
      </motion.h1>

      {EXPERIENCES.map((exp) => (
        <div key={exp.company} className="mb-12">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold">
              {exp.role} <span className="text-purple-300">@ {exp.company}</span>
            </h2>
            <p className="mt-2 text-sm text-neutral-400">
              {exp.year}, {exp.location}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:px-20">
            {exp.projects.map((project, index) => {
              const Icon = APP_ICONS[project.app];
              return (
                <motion.article
                  key={project.app}
                  data-palette={project.app}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
                  className={`flex flex-col rounded-2xl border border-strong bg-gradient-to-br from-panel to-screen p-5 sm:p-7 ${project.featured ? "md:col-span-2" : ""}`}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-2xl text-onaccent">
                      <Icon aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-ink">{project.name}</h3>
                      {project.year && <p className="text-sm text-muted">{project.year}</p>}
                    </div>
                  </div>

                  <ul className={`mb-6 grid list-disc gap-x-12 gap-y-2 pl-5 text-neutral-300 marker:text-accent ${project.featured ? "md:grid-cols-2" : ""}`}>
                    {project.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.name}
                      className="mb-6 h-48 w-full rounded-lg object-cover"
                    />
                  )}
                  {project.playstore && (
                    <a
                      href={project.playstore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-6 text-sm text-accent hover:underline"
                    >
                      View on Play Store{project.downloads && ` (${project.downloads} downloads)`} →
                    </a>
                  )}

                  <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="rounded-full border border-strong px-3 py-1 text-sm text-accent">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      ))}

      <Achievements />
    </div>
  );
}

export default Experience;
