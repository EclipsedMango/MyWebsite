<script setup>
import CodeEditor from "@/components/editor/CodeEditor.vue";
import CodeLine from "@/components/editor/CodeLine.vue";
import CodeFold from "@/components/editor/CodeFold.vue";
import CodeHint from "@/components/editor/CodeHint.vue";
import SimpleAboutMe from "@/pages/simple/SimpleAboutMe.vue";
import { simpleMode } from "@/viewerdata.js";
import { ABOUT, INTERESTS, SKILL_GROUPS, availability } from "@/aboutdata.js";

const status = availability || "Looking for work";

const FIELD_WIDTH = "education".length;
const skillWidth = Math.max(...SKILL_GROUPS.map((group) => group.code.length));

const RUN_OUTPUT = [
  `${ABOUT.name} - ${ABOUT.role}`,
  `${ABOUT.education}. ${status}.`,
  `Skills: ${SKILL_GROUPS.flatMap((group) => group.items).join(", ")}`,
  "Want to hire me? Open Contact.cpp.",
];
</script>

<template>
  <SimpleAboutMe v-if="simpleMode"></SimpleAboutMe>

  <CodeEditor v-else :path="['src', 'pages', 'AboutMe.cpp']">
    <CodeLine><span class="t-mac">#include</span> <span class="t-str">&lt;michael/about_me.h&gt;</span></CodeLine>
    <CodeLine></CodeLine>

    <CodeLine><span class="t-com">// who I am, in one class. hover the dotted names for more, or press ▶ to run main().</span></CodeLine>
    <CodeFold tail="};">
      <template #head>
        <span class="t-kw">class </span><span class="t-type">Michael</span> : <span class="t-kw">public </span>
        <span class="t-type">Developer</span><span class="t-p"> {</span>
      </template>

      <CodeLine><span class="t-kw">public</span>:</CodeLine>

      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">string </span><span class="t-var code-pad">{{ "name".padEnd(FIELD_WIDTH) }}</span> =
        <span class="t-str">"{{ ABOUT.name }}"</span><span class="t-p">;</span>
      </CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">string </span><span class="t-var code-pad">{{ "role".padEnd(FIELD_WIDTH) }}</span> =
        <span class="t-str">"{{ ABOUT.role }}"</span><span class="t-p">;</span>
      </CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">string </span><span class="t-var code-pad">{{ "education".padEnd(FIELD_WIDTH) }}</span> =
        <span class="t-str">"Recently graduated from </span>
        <CodeHint kind="school" :signature="ABOUT.school">
          <span class="t-str">{{ ABOUT.school }}</span>
          <template #doc>
            <p>The {{ ABOUT.schoolFull }}.</p>
          </template>
        </CodeHint><span class="t-str">"</span><span class="t-p">;</span>
      </CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">string </span><span class="t-var code-pad">{{ "status".padEnd(FIELD_WIDTH) }}</span> =
        <span class="t-str">"{{ status }}"</span><span class="t-p">;</span>
        <span class="t-com"> // say hi in <RouterLink to="/contact" class="code-link">Contact.cpp</RouterLink></span>
      </CodeLine>
      <CodeLine :indent="1"></CodeLine>

      <CodeLine :indent="1"><span class="t-com">// most of my projects focus on these two</span></CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">vector</span>&lt;<span class="t-type">Interest</span>&gt;
        <span class="t-var"> loves</span> = <span class="t-p">{ </span>
        <template v-for="(interest, index) in INTERESTS" :key="interest.id">
          <CodeHint kind="interest" :signature="interest.label">
            <span class="t-type">{{ interest.id }}</span>
            <template #doc>
              <p>{{ interest.blurb }}</p>
              <p>See them in <RouterLink to="/projects">Projects.cpp</RouterLink>.</p>
            </template>
          </CodeHint><span v-if="index < INTERESTS.length - 1" class="t-p">, </span>
        </template>
        <span class="t-p"> };</span>
      </CodeLine>
      <CodeLine :indent="1"></CodeLine>

      <CodeFold :indent="1" tail="} skills;">
        <template #head>
          <span class="t-kw">struct </span><span class="t-type">Skills</span><span class="t-p"> {</span>
        </template>

        <CodeLine v-for="group in SKILL_GROUPS" :key="group.code" :indent="2">
          <span class="t-type">std</span>::<span class="t-type">vector</span>&lt;<span class="t-type">std</span>::<span class="t-type">string</span>&gt;
          <span class="t-var code-pad">{{ group.code.padEnd(skillWidth) }}</span> = <span class="t-p">{ </span>
          <template v-for="(item, index) in group.items" :key="item">
            <span class="t-str">"{{ item }}"</span><span v-if="index < group.items.length - 1" class="t-p">, </span>
          </template>
          <span class="t-p"> };</span>
        </CodeLine>
      </CodeFold>
    </CodeFold>
    <CodeLine></CodeLine>

    <CodeFold run :run-output="RUN_OUTPUT">
      <template #head>
        <span class="t-kw">int </span><span class="t-fn">main</span><span class="t-p">()</span> <span class="t-p">{</span>
      </template>

      <CodeLine :indent="1">
        <span class="t-type">Michael</span><span class="t-var"> me</span><span class="t-p">;</span>
      </CodeLine>
      <CodeLine :indent="1">
        <span class="t-var">me</span><span class="t-p">.</span><RouterLink to="/contact" class="code-link">hire</RouterLink><span class="t-p">();</span>
        <span class="t-com"> // please :)</span>
      </CodeLine>
      <CodeLine :indent="1"><span class="t-kw">return </span><span class="t-num">0</span><span class="t-p">;</span></CodeLine>
    </CodeFold>
  </CodeEditor>
</template>

<style scoped>
.code-pad {
  white-space: pre;
}
</style>
