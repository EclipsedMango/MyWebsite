<script setup>
import { nextTick, onUnmounted, ref } from "vue";

defineProps({
  kind: { type: String, default: "" },
  signature: { type: String, default: "" },
});

const SHOW_DELAY = 300;
const HIDE_DELAY = 160;
const GAP = 6;
const MARGIN = 8;

const anchor = ref(null);
const popup = ref(null);
const open = ref(false);
const position = ref({ top: "0px", left: "0px" });

let timer = null;

function place() {
  if (!anchor.value || !popup.value) {
    return;
  }

  const box = anchor.value.getBoundingClientRect();
  const width = popup.value.offsetWidth;
  const height = popup.value.offsetHeight;

  const left = Math.max(MARGIN, Math.min(box.left, window.innerWidth - width - MARGIN));
  const fitsBelow = box.bottom + GAP + height <= window.innerHeight - MARGIN;
  const top = fitsBelow ? box.bottom + GAP : Math.max(MARGIN, box.top - GAP - height);

  position.value = { top: `${top}px`, left: `${left}px` };
}

function show(delay = SHOW_DELAY) {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    open.value = true;
    await nextTick();
    place();
  }, delay);
}

function hide() {
  clearTimeout(timer);
  timer = setTimeout(() => (open.value = false), HIDE_DELAY);
}

function keep() {
  clearTimeout(timer);
}

function close() {
  clearTimeout(timer);
  open.value = false;
}

onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <span
    ref="anchor"
    class="code-hint"
    :class="{ active: open }"
    tabindex="0"
    @mouseenter="show()"
    @mouseleave="hide"
    @focus="show(0)"
    @blur="hide"
    @keydown.esc="close"
  ><slot></slot></span>

  <Teleport to="body">
    <Transition name="hint">
      <div
        v-if="open"
        ref="popup"
        class="hint-popup"
        role="tooltip"
        :style="position"
        @mouseenter="keep"
        @mouseleave="hide"
      >
        <div v-if="kind || signature" class="hint-head">
          <span v-if="kind" class="hint-kind">{{ kind }}</span>
          <code class="hint-signature">{{ signature }}</code>
        </div>
        <div class="hint-body">
          <slot name="doc"></slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.code-hint {
  border-radius: 2px;

  text-decoration: underline dotted rgba(235, 235, 235, 0.28);
  text-underline-offset: 5px;

  cursor: help;
  transition: background-color 0.12s ease;
}

.code-hint:hover,
.code-hint.active {
  background-color: rgba(255, 255, 255, 0.07);
  text-decoration-color: rgba(235, 235, 235, 0.6);
}

.code-hint:focus-visible {
  outline: 1px solid var(--ide-accent);
  outline-offset: 2px;
}

.hint-popup {
  position: fixed;
  z-index: 100;

  width: max-content;
  max-width: min(440px, calc(100vw - 16px));

  border: 4px solid #3c3f41;
  border-radius: 8px;
  background-color: #2b2d30;

  overflow: hidden;
}

.hint-head {
  display: flex;
  align-items: baseline;
  gap: 8px;

  padding: 8px 12px;

  border-bottom: 4px solid #3c3f41;
  background-color: #26282b;
}

.hint-kind {
  color: var(--code-kw);
  font-family: var(--code-font);
  font-size: 16px;
  font-style: italic;
}

.hint-signature {
  color: var(--ide-text-bright);
  font-family: var(--code-font);
  font-size: 16px;
}

.hint-body {
  padding: 10px 12px 12px;

  color: #c9ccd1;
  font-family: "Roboto", system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.55;
}

.hint-body :deep(p + p) {
  margin-top: 6px;
}

.hint-body :deep(.hint-meta) {
  display: block;
  margin-top: 8px;

  color: var(--ide-text-muted);
  font-family: var(--code-font);
  font-size: 12px;
}

.hint-body :deep(a) {
  color: var(--code-fn);
}

</style>
