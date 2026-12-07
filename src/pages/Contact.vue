<script setup>
import { reactive } from "vue";
import CodeEditor from "@/components/editor/CodeEditor.vue";
import CodeLine from "@/components/editor/CodeLine.vue";
import CodeFold from "@/components/editor/CodeFold.vue";
import SimpleContact from "@/pages/simple/SimpleContact.vue";
import { simpleMode } from "@/viewerdata.js";
import { CONTACT_METHODS, CONTACT_STATUS, contactEmail, mailtoLink } from "@/contactdata.js";

const methodWidth = Math.max(...CONTACT_METHODS.map((method) => method.id.length));
const statusWidth = Math.max(...CONTACT_STATUS.map((item) => item.id.length));

const MESSAGE_FIELDS = [
  { key: "name", placeholder: "your name" },
  { key: "subject", placeholder: "what it's about" },
  { key: "body", placeholder: "your message" },
];
const messageWidth = Math.max(...MESSAGE_FIELDS.map((field) => field.key.length));

const message = reactive({ name: "", subject: "", body: "" });

function inputWidth(field) {
  return `${Math.max((message[field.key] || field.placeholder).length, 4) + 1}ch`;
}

function send() {
  window.location.href = mailtoLink(message);
}
</script>

<template>
  <SimpleContact v-if="simpleMode"></SimpleContact>

  <CodeEditor v-else :path="['src', 'pages', 'Contact.cpp']">
    <CodeLine><span class="t-mac">#include</span> <span class="t-str">&lt;michael/contact.h&gt;</span></CodeLine>
    <CodeLine></CodeLine>

    <CodeLine><span class="t-com">// the best ways to reach me. click one to open it.</span></CodeLine>
    <CodeFold tail="};">
      <template #head>
        <span class="t-kw">struct </span><span class="t-type">Contact</span><span class="t-p"> {</span>
      </template>

      <CodeLine v-for="method in CONTACT_METHODS" :key="method.id" :indent="1">
        <span class="t-type">std</span>::<span class="t-type">string </span><span class="t-var code-pad">{{ method.id.padEnd(methodWidth) }}</span> =
        <a
          v-if="method.value && method.href"
          :href="method.href"
          class="code-link"
          :target="method.href.startsWith('mailto:') ? undefined : '_blank'"
          rel="noopener"
        >"{{ method.value }}"</a>
        <span v-else class="t-str">"{{ method.value }}"</span><span class="t-p">;</span>
        <span v-if="!method.value" class="t-todo"> // TODO: add {{ method.label }}</span>
      </CodeLine>
    </CodeFold>
    <CodeLine></CodeLine>

    <CodeLine><span class="t-com">// when I'm around and how quickly I reply</span></CodeLine>
    <CodeFold tail="};">
      <template #head>
        <span class="t-kw">constexpr </span><span class="t-type">Status</span>
        <span class="t-var"> status</span> = <span class="t-p">{</span>
      </template>

      <CodeLine v-for="item in CONTACT_STATUS" :key="item.id" :indent="1">
        <span class="t-p">.</span><span class="t-var code-pad">{{ item.id.padEnd(statusWidth) }}</span> =
        <span class="t-str">"{{ item.value }}"</span><span class="t-p">,</span>
        <span v-if="!item.value" class="t-todo"> // TODO: add {{ item.label.toLowerCase() }}</span>
      </CodeLine>
    </CodeFold>
    <CodeLine></CodeLine>

    <CodeLine><span class="t-com">// write me a message right here, then call send() to open it in your mail app</span></CodeLine>
    <CodeFold>
      <template #head>
        <span class="t-kw">void </span><span class="t-fn">writeMessage</span><span class="t-p">()</span> <span class="t-p">{</span>
      </template>

      <CodeLine :indent="1">
        <span class="t-type">Message</span><span class="t-var"> msg</span><span class="t-p">;</span>
      </CodeLine>

      <CodeLine v-for="field in MESSAGE_FIELDS" :key="field.key" :indent="1">
        <span class="t-var">msg</span><span class="t-p">.</span><span class="t-var code-pad">{{ field.key.padEnd(messageWidth) }}</span> =
        <label class="code-input-wrap t-str">"<input
          v-model="message[field.key]"
          class="code-input"
          :style="{ width: inputWidth(field) }"
          type="text"
          :placeholder="field.placeholder"
          :aria-label="field.placeholder"
          :disabled="!contactEmail"
          spellcheck="false"
          @keydown.enter="send"
        >"</label><span class="t-p">;</span>
      </CodeLine>

      <CodeLine :indent="1"></CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">mail</span>::<button
          class="code-link code-button"
          type="button"
          :disabled="!contactEmail"
          @click="send"
        >send</button><span class="t-p">(</span><span class="t-var">msg</span><span class="t-p">);</span>
        <span v-if="!contactEmail" class="t-todo"> // TODO: works once an email is added in contactdata.js</span>
      </CodeLine>
    </CodeFold>
  </CodeEditor>
</template>

<style scoped>
.code-pad {
  white-space: pre;
}

.code-input-wrap {
  display: inline-flex;
  align-items: baseline;
  max-width: 100%;
  text-indent: 0;
}

.code-input {
  min-width: 0;
  max-width: 100%;
  padding: 0 2px;

  border: none;
  border-bottom: 1px dashed rgba(137, 202, 120, 0.4);
  background: transparent;

  color: var(--code-str);
  font: inherit;
  text-indent: 0;
}

.code-input::placeholder {
  color: rgba(137, 202, 120, 0.35);
  font-style: italic;
}

.code-input:focus {
  border-bottom-color: var(--code-str);
  background-color: rgba(137, 202, 120, 0.08);
  outline: none;
}

.code-input:disabled {
  cursor: not-allowed;
}

.code-button {
  padding: 0;

  border: none;
  background: none;

  font: inherit;
  cursor: pointer;
}

.code-button:disabled {
  color: var(--code-fg);
  text-decoration: none;
  cursor: not-allowed;
}

.code-button:disabled:hover {
  background: none;
  box-shadow: none;
}
</style>
