import type { StaticImageData } from "next/image";

/** Screens on the hero phone (and experience cards), each with its own palette in globals.css. */
export type ScreenId = "home" | "dramaflicks" | "radio" | "unmix" | "recorder";
/** Apps with an experience card. unMix Offline has no phone screen of its own. */
export type AppId = Exclude<ScreenId, "home"> | "unmix-offline";

export interface ExperienceProject {
  /** Sets the card's icon and colours. */
  app: AppId;
  name: string;
  description: string[];
  technologies: string[];
  year?: string;
  image?: StaticImageData;
  playstore?: string;
  /** Shown next to the Play Store link, e.g. "5M+". */
  downloads?: string;
  /** Gives the card the full width of the section. */
  featured?: boolean;
}

export interface ExperienceItem {
  year: string;
  location: string;
  role: string;
  company: string;
  projects: ExperienceProject[];
}

export interface EducationItem {
  year: string;
  role: string;
  company: string;
  score?: string;
  description: string;
  technologies: string[];
}

export interface SkillGroup {
  group: string;
  skills: string[];
}

export interface Achievement {
  icon: "award" | "leetcode";
  title: string;
  detail: string;
  link?: string;
}

export interface ProjectItem {
  title: string;
  image: StaticImageData;
  description: string[];
  technologies: string[];
  downloadLink?: string;
  /** The website is on a free server that sleeps when nobody uses it. Shows a note under the buttons. */
  sleeps?: boolean;
  /** Page with the newest release of an Android app. */
  apkLink?: string;
  githubLink?: string;
}

export interface ContactInfo {
  address: string;
  phoneNo: string;
  email: string;
}
