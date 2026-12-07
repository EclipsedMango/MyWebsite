<script setup>
import { computed, getCurrentInstance, inject, onMounted, onUnmounted, ref } from "vue";
import ChevronIcon from "@/components/Icons/ChevronIcon.vue";
import RunIcon from "@/components/Icons/RunIcon.vue";
import { EDITOR_KEY, FOLD_KEY } from "@/components/editor/editorkeys.js";

const props = defineProps({
  indent: { type: Number, default: 0 },
  run: { type: Boolean, default: false },
  runOutput: { type: Array, default: () => [] },
  fold: { type: Boolean, default: false },
  folded: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  problem: { type: String, default: "" },
  severity: { type: String, default: "warning" },
});

const emit = defineEmits(["toggle"]);

const editor = inject(EDITOR_KEY, null);
const parentFold = inject(FOLD_KEY, null);
const uid = getCurrentInstance().uid;

const rowEl = ref(null);
const contentEl = ref(null);

const isCaretLine = computed(() => editor?.caret.uid === uid);
const isFlashing = computed(() => editor?.flashUid.value === uid);

const entry = {
  uid,
  getEl: () => rowEl.value,
  reveal: () => parentFold?.expand(),
};

const cleanups = [];

onMounted(() => {
  if (!editor) {
    return;
  }

  if (props.problem) {
    cleanups.push(editor.registerProblem({ ...entry, message: props.problem, severity: props.severity }));
  }
});

onUnmounted(() => cleanups.forEach((cleanup) => cleanup()));

function focus(event) {
  editor?.focusLine(uid, rowEl.value, contentEl.value, props.indent, event);
}

function runIt() {
  editor?.run(props.runOutput);
}
</script>

<template>
  <div
    ref="rowEl"
    class="code-row"
    :class="{
      caret: isCaretLine,
      flash: isFlashing,
      block,
      [`has-${severity}`]: !!problem,
    }"
    @click="focus"
  >
    <div class="code-gutter">
      <button
        v-if="run"
        class="gutter-run"
        type="button"
        title="Run 'main()'"
        @click.stop="runIt"
      >
        <RunIcon></RunIcon>
      </button>
      <span v-else-if="problem" class="gutter-problem" :class="severity" :title="problem">
        <svg v-if="severity === 'error'" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" fill="currentColor"></circle>
          <path d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8" stroke="#1e1e1e" stroke-width="1.6" stroke-linecap="round"></path>
        </svg>
        <svg v-else viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M8 1.5l7 12.5H1z" fill="currentColor"></path>
          <path d="M8 6v4" stroke="#1e1e1e" stroke-width="1.6" stroke-linecap="round"></path>
          <circle cx="8" cy="12" r="0.9" fill="#1e1e1e"></circle>
        </svg>
      </span>
      <span class="code-number"></span>
      <button
        v-if="fold"
        class="gutter-fold"
        :class="{ folded }"
        type="button"
        :title="folded ? 'Expand' : 'Collapse'"
        @click.stop="emit('toggle')"
      >
        <ChevronIcon></ChevronIcon>
      </button>
    </div>

    <div ref="contentEl" class="code-content" :style="{ '--level': indent }">
      <slot></slot>
      <span v-if="problem" class="error-lens" :class="severity">{{ problem }}</span>
    </div>
  </div>
</template>

<style scoped>
.code-row {
  counter-increment: line;

  display: flex;
  flex-direction: row;
  align-items: stretch;

  min-height: var(--code-line);
}

.code-row:hover {
  background-color: var(--code-hover-row);
}

.code-row.caret {
  background-color: var(--code-caret-row);
}

.code-row.has-warning {
  background-color: var(--code-warning-row);
}

.code-row.has-error {
  background-color: var(--code-error-row);
}

.code-row.flash {
  background-color: var(--code-flash-row);
  transition: none;
}

.code-gutter {
  position: relative;

  display: grid;
  grid-template-columns: 20px 1fr 14px;
  align-items: start;

  flex: 0 0 var(--code-gutter);
  width: var(--code-gutter);
  padding-right: 2px;

  user-select: none;
}

.code-number {
  grid-column: 2;
  padding-right: 6px;

  color: var(--code-line-number);
  font-size: 14px;
  line-height: var(--code-line);
  text-align: right;
}

.code-number::before {
  content: counter(line);
}

.code-row.caret .code-number {
  color: var(--ide-text-bright);
}

.gutter-run,
.gutter-fold,
.gutter-problem {
  display: flex;
  align-items: center;
  justify-content: center;

  height: var(--code-line);
  padding: 0;

  border: none;
  background: none;
}

.gutter-run,
.gutter-fold {
  cursor: pointer;
}

.gutter-run {
  grid-column: 1;

  border-radius: 4px;
  color: #59a869;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.gutter-run:hover {
  background-color: rgba(89, 168, 105, 0.16);
  color: #6fc47f;
}

.gutter-problem {
  grid-column: 1;
  cursor: help;
}

.gutter-problem.warning {
  color: var(--code-warning);
}

.gutter-problem.error {
  color: var(--code-error);
}

.gutter-fold {
  grid-column: 3;

  color: var(--ide-text-muted);
  transform: rotate(90deg);
  transition: transform 0.15s ease, color 0.15s ease;
}

.gutter-fold.folded {
  transform: rotate(0deg);
}

.gutter-fold:hover {
  color: var(--ide-text-bright);
}

.code-content {
  flex: 1;
  min-width: 0;
  padding-left: calc(var(--level) * var(--code-indent) + var(--code-indent));
  padding-right: 32px;
  text-indent: calc(-1 * var(--code-indent));

  background-image: repeating-linear-gradient(
    to right,
    var(--ide-guide) 0 1px,
    transparent 1px var(--code-indent)
  );
  background-repeat: no-repeat;
  background-size: calc(var(--level) * var(--code-indent)) 100%;

  overflow-wrap: anywhere;
}

.code-row.block > .code-content {
  padding-top: 4px;
  padding-bottom: 4px;
  padding-left: calc(var(--level) * var(--code-indent));
  text-indent: 0;
}

.error-lens {
  margin-left: 3ch;
  padding: 1px 8px;

  border-radius: 10px;

  font-size: 1.0em;
  font-style: italic;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.error-lens.warning {
  background-color: rgba(229, 190, 112, 0.1);
  color: var(--code-warning);
}

.error-lens.error {
  background-color: rgba(240, 98, 98, 0.12);
  color: var(--code-error);
}
</style>
