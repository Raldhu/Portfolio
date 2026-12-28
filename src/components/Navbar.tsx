"use client";

import { useState } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { TbBrandLeetcode } from "react-icons/tb";
import { SiCodeforces } from "react-icons/si";
import { Link } from "react-scroll";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { useActiveSection } from "@/components/useActiveSection";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "technologies", label: "Technologies" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "project", label: "Project" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = SECTIONS.map(({ id }) => id);

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yatin-yadav-iitrpr/", Icon: FaLinkedin, color: "text-[#006394]" },
  { label: "GitHub", href: "https://github.com/Raldhu", Icon: FaGithub, color: "text-[#F7F7F7]" },
  { label: "LeetCode", href: "https://leetcode.com/u/RALDHU/", Icon: TbBrandLeetcode, color: "text-[#EB9E1A]" },
  { label: "CodeForces", href: "https://codeforces.com/profile/RALDHU", Icon: SiCodeforces, color: "text-[#BA1B1C]" },
];

function Navbar() {
  const [nav, setNav] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const handleClick = () => setNav(!nav);

  const links = (className: string, onClick?: () => void) =>
    SECTIONS.map(({ id, label }) => (
      <Link
        key={id}
        href={`#${id}`}
        to={id}
        smooth={true}
        offset={-70}
        duration={500}
        onClick={onClick}
        aria-current={id === active ? "location" : undefined}
        className={`cursor-pointer decoration-2 underline-offset-8 hover:text-purple-600 aria-[current]:text-purple-300 aria-[current]:underline ${className}`}
      >
        {label}
      </Link>
    ));

  const socials = SOCIALS.map(({ label, href, Icon, color }) => (
    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon className={`${color} hover:scale-110`} />
    </a>
  ));

  return (
    <motion.nav
      className="z-50 mb-20 flex items-center fixed justify-between py-3 top-0 left-0 w-full h-[75px] bg-purple-100 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-20 border border-gray-100"
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="flex flex-shrink-0 items-center">
        <Image className="mx-2 w-14" src={logo} sizes="56px" loading="eager" alt="" />
      </div>
      <div className="hidden md:flex m-8 gap-3 text-xl">{links("")}</div>
      <div className="hidden md:flex m-8 items-center justify-center gap-4 text-2xl">{socials}</div>
      <div className="md:hidden flex items-center m-8">
        <button onClick={handleClick} aria-label={nav ? "Close menu" : "Open menu"} aria-expanded={nav}>
          {nav ? <AiOutlineClose size={30} /> : <AiOutlineMenu size={30} />}
        </button>
      </div>
      <div
        className={
          nav
            ? "absolute top-0 left-0 w-full h-screen bg-gray-800 flex flex-col items-center justify-center"
            : "hidden"
        }
      >
        {links("py-6 text-4xl", handleClick)}
        <div className="flex items-center justify-center gap-4 py-6 text-4xl">{socials}</div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
