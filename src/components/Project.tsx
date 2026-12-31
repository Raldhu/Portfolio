"use client";

import Image from "next/image";
import { FaAndroid, FaGithub } from "react-icons/fa";
import { PROJECTS } from "@/constants";
import { motion } from "framer-motion";

function Project() {
  return (
    <div className="border-neutral-900 pb-4">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Projects
      </motion.h2>
      <div>
        {PROJECTS.map((project, index) => (
          <div
            key={index}
            className="mb-8 flex flex-wrap items-center justify-center lg:justify-center"
          >
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="mb-6 w-full lg:w-1/4"
            >
              <Image
                src={project.image}
                width={250}
                alt={project.title}
                className="mb-6 rounded"
              />
              <div className="flex w-[250px] justify-center gap-3">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex items-center gap-2 rounded border border-purple-500 px-4 py-2 text-white hover:bg-purple-700">
                    <FaGithub aria-hidden />
                    GitHub
                  </a>
                )}
                {project.apkLink && (
                  <a
                    href={project.apkLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get APK for ${project.title}`}
                    className="inline-flex items-center gap-2 rounded border border-purple-500 bg-purple-500 px-4 py-2 text-white hover:bg-purple-700">
                    <FaAndroid aria-hidden />
                    Get APK
                  </a>
                )}
                {project.downloadLink && (
                  <a
                    href={project.downloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded border border-purple-500 bg-purple-500 px-4 py-2 text-white hover:bg-purple-700">
                    Website
                  </a>
                )}
              </div>
              {project.sleeps && (
                <p className="mt-3 w-[250px] text-center text-sm text-neutral-400">
                  Free server: it may take a minute to wake up. If you see an error, try again.
                </p>
              )}
            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="w-full max-w-xl lg:w-3/4"
            >
              <h6 className="mb-2 font-semibold">{project.title}</h6>
              <ul className="mb-4 text-neutral-400 list-disc list-inside">
                {project.description.map((desc, idx) => (
                  <li key={idx}>{desc}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-300"
                >
                  {tech}
                </span>
              ))}
              </div>
              {/* {project.downloadLink && (
                <a
                  href={project.downloadLink}
                  download
                  className='mt-4 inline-block rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-700'>
                  Download
                </a>
              )} */}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
