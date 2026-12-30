import { ref, watch } from "vue";

const compactQuery = window.matchMedia("(max-width: 900px)");
export const compactLayout = ref(compactQuery.matches);
compactQuery.addEventListener("change", (event) => (compactLayout.value = event.matches));

export const navBarCollapsed = ref(compactLayout.value);
watch(compactLayout, (compact) => (navBarCollapsed.value = compact));

export const activeTool = ref("project");
export const SIDEBAR_WIDTH = 450;
export const TOOL_STRIP_WIDTH = 60;
export const SIDEBAR_WIDTH_COLLAPSED = TOOL_STRIP_WIDTH;
export const MIN_SIDEBAR_WIDTH = 220;
export const MIN_EDITOR_WIDTH = 320;
/* Strip of page left visible beside the floating tool window, to tap it closed. */
const COMPACT_GAP = 40;

export const sidebarWidth = ref(Math.min(SIDEBAR_WIDTH, maxSidebarWidth()));
export const sidebarResizing = ref(false);

export function maxSidebarWidth() {
  const available = window.innerWidth - (compactLayout.value ? COMPACT_GAP : MIN_EDITOR_WIDTH);

  return Math.max(MIN_SIDEBAR_WIDTH, available);
}

export function setSidebarWidth(width) {
  sidebarWidth.value = Math.round(
    Math.min(Math.max(width, MIN_SIDEBAR_WIDTH), maxSidebarWidth())
  );
}

export function dismissCompactNavBar() {
  if (compactLayout.value) {
    navBarCollapsed.value = true;
  }
}

export const TOOLS = {
  project: { title: "Project", subtitle: "" },
  "version-control": { title: "Version Control", subtitle: "Log" },
};

export function selectTool(tool) {
  if (activeTool.value === tool && !navBarCollapsed.value) {
    navBarCollapsed.value = true;
    return;
  }

  activeTool.value = tool;
  navBarCollapsed.value = false;
}
