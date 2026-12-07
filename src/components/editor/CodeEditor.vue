<script setup>
import { computed, nextTick, onMounted, onUnmounted, provide, reactive, ref, watch } from "vue";
import { iconForFile } from "@/fileicons.js";
import ChevronIcon from "@/components/Icons/ChevronIcon.vue";
import FolderIcon from "@/components/Icons/FolderIcon.vue";
import GitBranchIcon from "@/components/Icons/GitBranchIcon.vue";
import WarningIcon from "@/components/Icons/WarningIcon.vue";
import ErrorIcon from "@/components/Icons/ErrorIcon.vue";
import CheckIcon from "@/components/Icons/CheckIcon.vue";
import { EDITOR_KEY } from "@/components/editor/editorkeys.js";
import { escapeHtml, printToTerminal } from "@/terminaldata.js";

const props = defineProps({
  path: { type: Array, default: () => [] },
});

const INDENT_SIZE = 4;
const IDENTIFIER_SELECTOR = ".t-var, .t-type, .t-fn, .t-param";

const fileName = computed(() => props.path.at(-1) ?? "");
const fileIcon = computed(() => iconForFile(fileName.value));

const crumbs = computed(() => props.path.map((name, index) => ({
  name,
  icon: index === props.path.length - 1 ? fileIcon.value : FolderIcon,
})));

const linesEl = ref(null);

const caret = reactive({ uid: null, line: 1, col: 1 });

function rows() {
  return linesEl.value ? [...linesEl.value.querySelectorAll(".code-row")] : [];
}

function lineOf(el) {
  return rows().indexOf(el) + 1;
}

function columnAt(event, contentEl, indent) {
  let node = null;
  let offset = 0;

  if (event && document.caretPositionFromPoint) {
    const position = document.caretPositionFromPoint(event.clientX, event.clientY);
    node = position?.offsetNode;
    offset = position?.offset ?? 0;
  } else if (event && document.caretRangeFromPoint) {
    const range = document.caretRangeFromPoint(event.clientX, event.clientY);
    node = range?.startContainer;
    offset = range?.startOffset ?? 0;
  }

  if (!node || !contentEl?.contains(node)) {
    return indent * INDENT_SIZE + 1;
  }

  try {
    const range = document.createRange();
    range.setStart(contentEl, 0);
    range.setEnd(node, offset);

    return indent * INDENT_SIZE + range.toString().replace(/\s+/g, " ").trimStart().length + 1;
  } catch {
    return indent * INDENT_SIZE + 1;
  }
}

function focusLine(uid, rowEl, contentEl, indent, event) {
  caret.uid = uid;
  caret.line = lineOf(rowEl);
  caret.col = columnAt(event, contentEl, indent);
}

const problems = reactive([]);

function register(list, entry) {
  list.push(entry);

  return () => {
    const index = list.findIndex((item) => item.uid === entry.uid);

    if (index !== -1) {
      list.splice(index, 1);
    }
  };
}

function inDocumentOrder(list) {
  return [...list]
    .map((item) => ({ ...item, line: lineOf(item.getEl()) }))
    .sort((a, b) => a.line - b.line);
}

const orderedProblems = computed(() => inDocumentOrder(problems));

const errorCount = computed(() => problems.filter((p) => p.severity === "error").length);
const warningCount = computed(() => problems.length - errorCount.value);

const lineCount = ref(0);

onMounted(() => {
  lineCount.value = rows().length;
});

const flashUid = ref(null);
let flashTimer = null;

async function reveal(item) {
  item.reveal?.();
  await nextTick();

  const el = item.getEl();

  if (!el) {
    return;
  }

  el.scrollIntoView({ block: "center", behavior: "smooth" });

  caret.uid = item.uid;
  caret.line = lineOf(el);
  caret.col = 1;

  clearTimeout(flashTimer);
  flashUid.value = item.uid;
  flashTimer = setTimeout(() => (flashUid.value = null), 700);
}

function revealFirstProblem() {
  const [first] = orderedProblems.value;

  if (first) {
    reveal(first);
  }
}

function run(output) {
  const binary = fileName.value.replace(/\.\w+$/, "").toLowerCase();
  const source = props.path.join("/");

  printToTerminal(
    `<span class="text-muted">$</span> <span class="command">g++ -std=c++20 ${escapeHtml(source)} -o ${escapeHtml(binary)} &amp;&amp; ./${escapeHtml(binary)}</span>`,
    ...output.map(escapeHtml),
    `<span class="text-muted">Process finished with exit code 0</span>`,
  );
}

const highlighted = ref("");
const highlightCount = ref(0);

function applyHighlight(word) {
  if (!linesEl.value) {
    return;
  }

  linesEl.value.querySelectorAll(".t-match").forEach((node) => node.classList.remove("t-match"));

  let count = 0;

  if (word) {
    linesEl.value.querySelectorAll(IDENTIFIER_SELECTOR).forEach((node) => {
      if (node.textContent.trim() === word) {
        node.classList.add("t-match");
        count++;
      }
    });
  }

  highlighted.value = count ? word : "";
  highlightCount.value = count;
}

function onLinesClick(event) {
  const token = event.target.closest?.(IDENTIFIER_SELECTOR);
  const word = token?.textContent.trim() ?? "";

  applyHighlight(word === highlighted.value ? "" : word);
}

function onKeydown(event) {
  if (event.key === "Escape") {
    applyHighlight("");
  }
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  clearTimeout(flashTimer);
});

watch(() => props.path.join("/"), () => applyHighlight(""));

provide(EDITOR_KEY, {
  caret,
  flashUid,
  focusLine,
  run,
  registerProblem: (entry) => register(problems, entry),
});
</script>

<template>
  <div class="code-editor">
    <div v-if="crumbs.length" class="editor-breadcrumbs">
      <template v-for="(crumb, index) in crumbs" :key="crumb.name">
        <ChevronIcon v-if="index > 0" class="crumb-separator"></ChevronIcon>
        <span class="crumb">
          <component :is="crumb.icon" class="crumb-icon"></component>
          {{ crumb.name }}
        </span>
      </template>
    </div>

    <div class="editor-body">
      <div class="editor-main">
        <div class="editor-scroll">
          <div ref="linesEl" class="editor-lines" @click="onLinesClick">
            <slot></slot>
          </div>
        </div>

        <button
          class="inspection-widget"
          :class="{ error: errorCount, warning: !errorCount && warningCount }"
          type="button"
          :title="problems.length ? 'Go to the first problem' : 'No problems found'"
          @click="revealFirstProblem"
        >
          <span v-if="errorCount" class="problem-count"><ErrorIcon class="problem-icon"></ErrorIcon>{{ errorCount }}</span>
          <span v-if="warningCount" class="problem-count"><WarningIcon class="problem-icon"></WarningIcon>{{ warningCount }}</span>
          <CheckIcon v-if="!problems.length" class="problem-icon"></CheckIcon>
        </button>
      </div>
    </div>

    <footer class="editor-statusbar">
      <button
        class="status-item status-problems"
        :class="{ error: errorCount, warning: !errorCount && warningCount }"
        type="button"
        :disabled="!problems.length"
        @click="revealFirstProblem"
      >
        <template v-if="problems.length">
          <span v-if="errorCount" class="problem-count">
            <ErrorIcon class="problem-icon"></ErrorIcon>
            {{ errorCount }} {{ errorCount === 1 ? "error" : "errors" }}
          </span>
          <span v-if="warningCount" class="problem-count">
            <WarningIcon class="problem-icon"></WarningIcon>
            {{ warningCount }} {{ warningCount === 1 ? "warning" : "warnings" }}
          </span>
        </template>
        <span v-else class="problem-count">
          <CheckIcon class="problem-icon"></CheckIcon>
          No problems
        </span>
      </button>

      <span v-if="highlighted" class="status-item status-usages">
        {{ highlightCount }} {{ highlightCount === 1 ? "usage" : "usages" }} of
        <code>{{ highlighted }}</code>
        <span class="t-fade">· Esc to clear</span>
      </span>

      <span class="status-spacer"></span>

      <span class="status-item" title="Caret position">Ln {{ caret.line }}, Col {{ caret.col }}</span>
      <span class="status-item status-wide">{{ lineCount }} lines</span>
      <span class="status-item status-wide">LF</span>
      <span class="status-item status-wide">UTF-8</span>
      <span class="status-item status-wide">4 spaces</span>
      <span class="status-item">C++20</span>
      <span class="status-item status-branch">
        <GitBranchIcon class="status-icon"></GitBranchIcon>
        main
      </span>
    </footer>
  </div>
</template>

<style scoped>
.code-editor {
  container-type: inline-size;

  display: flex;
  flex-direction: column;

  flex: 1;
  min-width: 0;
  min-height: 0;

  background-color: var(--ide-bg);
  font-family: var(--code-font);
}

.editor-breadcrumbs {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2px;

  flex: 0 0 auto;
  padding: 6px 12px;

  border-bottom: 4px solid var(--ide-border);

  color: var(--ide-text);
  font-size: 18px;
  white-space: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
}

.crumb {
  display: inline-flex;
  align-items: center;
  gap: 5px;

  padding: 1px 4px;
  border-radius: 3px;
}

.crumb:last-child {
  color: var(--ide-text-bright);
}

.crumb-icon {
  flex: 0 0 14px;
  width: 14px;
  height: 14px;

  color: var(--ide-icon);
}

.crumb-separator {
  flex: 0 0 12px;
  width: 12px;
  height: 12px;

  color: var(--ide-text-muted);
}

.editor-body {
  display: flex;
  flex-direction: row;

  flex: 1;
  min-height: 0;
}

.editor-main {
  position: relative;

  display: flex;

  flex: 1;
  min-width: 0;
}

.editor-scroll {
  flex: 1;
  min-width: 0;

  overflow-y: auto;
  overflow-x: hidden;
}

.editor-lines {
  counter-reset: line;

  min-height: 100%;
  padding-top: 6px;
  padding-bottom: 48px;

  background-image: linear-gradient(
    to right,
    var(--code-gutter-bg) 0 var(--code-gutter),
    var(--ide-bg) var(--code-gutter)
  );

  font-size: var(--code-size);
  line-height: var(--code-line);
  color: var(--code-fg);
}

.inspection-widget {
  position: absolute;
  top: 8px;
  right: 18px;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 2px 8px;

  border: 1px solid transparent;
  border-radius: 5px;
  background-color: var(--ide-bg);

  color: #6fbf7f;
  font-family: var(--code-font);
  font-size: 24px;
  line-height: 24px;

  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

/* Icons sized to the text beside them, so they scale with the widget's and status bar's font-size. */
.problem-count {
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
}

.problem-icon {
  flex: 0 0 1em;
  width: 1em;
  height: 1em;
}

.inspection-widget:hover {
  border-color: var(--ide-border);
  background-color: var(--ide-hover);
}

.inspection-widget.warning {
  color: var(--code-warning);
}

.inspection-widget.error {
  color: var(--code-error);
}

.editor-statusbar {
  display: flex;
  align-items: center;
  gap: 2px;

  flex: 0 0 auto;
  min-height: 30px;
  padding: 0 8px;

  border-top: 4px solid var(--ide-border);
  border-bottom: 4px solid var(--ide-border);
  background-color: var(--ide-bar);

  color: var(--ide-text);
  font-size: 18px;
  white-space: nowrap;
  overflow: hidden;
}

.status-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 3px 8px;

  border: none;
  border-radius: 4px;
  background: none;

  color: inherit;
  font-family: inherit;
  font-size: inherit;
}

button.status-item:not(:disabled) {
  cursor: pointer;
}

button.status-item:not(:disabled):hover {
  background-color: var(--ide-hover-light);
  color: var(--ide-text-bright);
}

.status-problems {
  color: #6fbf7f;
}

.status-problems.warning {
  color: var(--code-warning);
}

.status-problems.error {
  color: var(--code-error);
}

.status-usages code {
  color: var(--ide-text-bright);
}

.status-spacer {
  flex: 1;
}

.status-icon {
  width: 14px;
  height: 14px;
}

@container (max-width: 700px) {
  .status-wide,
  .status-usages {
    display: none;
  }
}

.editor-scroll::-webkit-scrollbar {
  width: 12px;
}

.editor-scroll::-webkit-scrollbar-thumb {
  background-color: var(--ide-scrollbar);
  border: 3px solid var(--ide-bg);
  border-radius: 6px;
}

.editor-scroll::-webkit-scrollbar-thumb:hover {
  background-color: var(--ide-scrollbar-hover);
}

.editor-scroll::-webkit-scrollbar-track {
  background: transparent;
}
</style>
