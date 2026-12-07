/*
 * THIS IS FOR FUTURE ME TO ADD IMAGES / VIDEOS:
 *
 * video:  an (unlisted) YouTube link, any form works: youtu.be/..., youtube.com/watch?v=..., or just the id.
 *         Leave empty to show a placeholder.
 * images: screenshots. Put the files in public/projects/ and list them like
 *         { src: "/projects/zenith-1.png", alt: "Gravity puzzle room" }.
 */

export const PROJECTS = [
  {
    id: "zenith",
    name: "Zenith",
    engine: "DawnEngine",
    type: "Team project",
    tagline: "A gravity puzzle platformer on our own C++ engine.",
    summary: [
      "Flip gravity to walk on walls and ceilings. I worked mostly on the engine's renderer.",
    ],
    myWork: [
      "Ported the renderer to Vulkan, matching every OpenGL feature",
      "Clustered forward rendering with a Z-prepass, frustum culling and front-to-back sorting",
      "Volumetric lighting and fog volumes, with a depth-aware blue-noise blur",
      "Reworked shadows: shadow caching, slot heuristics with fading, coloured shadows and hardware PCF",
      "GTAO-style ambient occlusion with a visibility bitmask",
      "A decal system with light decals, coloured glass and layering",
      "Custom shaders for the game: gravity fields, rifts, cracks, crystals, holograms and stars",
      "Font and UI rendering, plus Tracy profiling and RenderDoc debug labels",
      "Lighting for the game's levels",
    ],
    stack: ["C++20", "Vulkan", "OpenGL", "GLSL", "Jolt Physics", "Dear ImGui", "Tracy"],
    links: [],
    privateNote: "The code is private since it was a team project.",
    video: "",
    images: [],
  },
  {
    id: "mangoaa",
    name: "MangoAA",
    engine: "",
    type: "Solo project",
    tagline: "Drop-in anti-aliasing for OpenGL.",
    summary: [
      "Add FXAA, SMAA or DSAA to a renderer with a single apply() call. It all runs on compute shaders.",
    ],
    myWork: [
      "FXAA: cheap luminance edge detection and blending",
      "SMAA: three passes (edge detection, blend weights from lookup textures, final blend)",
      "DSAA: finds geometric silhouettes from a 3× resolution depth pre-pass instead of colour",
      "Switch algorithms at runtime through a single std::variant context",
      "Shaders embedded at build time, with CMake FetchContent support and GLAD handled for you",
    ],
    stack: ["C++20", "OpenGL 4.6", "GLSL compute", "CMake"],
    links: [{ label: "GitHub", href: "https://github.com/EclipsedMango/MangoAA" }],
    privateNote: "",
    video: "",
    images: [],
  },
];

export function youtubeEmbedUrl(link) {
  if (!link) {
    return "";
  }

  const match = link.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/) ?? link.match(/^([\w-]{11})$/);

  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0` : "";
}
