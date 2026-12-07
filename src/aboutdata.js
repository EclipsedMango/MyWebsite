
import { CONTACT_STATUS } from "@/contactdata.js";

export const ABOUT = {
  name: "Michael Iordanou",
  role: "Graphics programmer & game developer",
  school: "AIE",
  schoolFull: "Academy of Interactive Entertainment",
  education: "Recently graduated from AIE",
};

export const availability = CONTACT_STATUS.find((item) => item.id === "availability")?.value ?? "";

export const INTERESTS = [
  { id: "GraphicsProgramming", label: "Graphics programming", blurb: "Rendering, shaders and engines." },
  { id: "GameDevelopment", label: "Game development", blurb: "Making games and the tech behind them." },
];

export const SKILL_GROUPS = [
  { code: "languages", label: "Languages", items: ["C", "C++", "C#", "Java", "GLSL"] },
  { code: "graphicsApis", label: "Graphics APIs", items: ["OpenGL", "Vulkan"] },
  { code: "tools", label: "Tools", items: ["JetBrains IDEs", "Visual Studio Code", "Neovim"] },
  { code: "platforms", label: "Platforms", items: ["Linux", "Windows"] },
];
