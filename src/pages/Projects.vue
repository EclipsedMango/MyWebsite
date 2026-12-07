<script setup>
import CodeEditor from "@/components/editor/CodeEditor.vue";
import CodeLine from "@/components/editor/CodeLine.vue";
import CodeFold from "@/components/editor/CodeFold.vue";
import CodeHint from "@/components/editor/CodeHint.vue";
import CodeInlay from "@/components/editor/CodeInlay.vue";
import ProjectMedia from "@/components/ProjectMedia.vue";
import SimpleProjects from "@/pages/simple/SimpleProjects.vue";
import { simpleMode } from "@/viewerdata.js";
import { PROJECTS } from "@/projectsdata.js";

const FIELD_WIDTH = "tagline".length;

function field(name) {
  return `.${name.padEnd(FIELD_WIDTH)}`;
}
</script>

<template>
  <SimpleProjects v-if="simpleMode"></SimpleProjects>

  <CodeEditor v-else :path="['src', 'pages', 'Projects.cpp']">
    <CodeLine><span class="t-mac">#include</span> <span class="t-str">&lt;michael/projects.h&gt;</span></CodeLine>
    <CodeLine></CodeLine>
    <CodeLine><span class="t-com">// the projects I'm proudest of. hover a project's name for the full story.</span></CodeLine>

    <template v-for="project in PROJECTS" :key="project.id">
      <CodeLine></CodeLine>
      <CodeFold tail="};">
        <template #head>
          <span class="t-type">Project </span><span class="t-var">{{ project.id }}</span> = <span class="t-p">{</span>
        </template>

        <CodeLine :indent="1">
          <span class="t-var code-pad">{{ field("name") }}</span> =
          <CodeHint :kind="project.type.toLowerCase()" :signature="project.name">
            <span class="t-str">"{{ project.name }}"</span>
            <template #doc>
              <p v-for="(paragraph, index) in project.summary" :key="index">{{ paragraph }}</p>
            </template>
          </CodeHint><span class="t-p">,</span>
        </CodeLine>
        <CodeLine v-if="project.engine" :indent="1">
          <span class="t-var code-pad">{{ field("engine") }}</span> =
          <span class="t-str">"{{ project.engine }}"</span><span class="t-p">,</span>
        </CodeLine>
        <CodeLine :indent="1">
          <span class="t-var code-pad">{{ field("type") }}</span> =
          <span class="t-str">"{{ project.type }}"</span><span class="t-p">,</span>
        </CodeLine>
        <CodeLine :indent="1">
          <span class="t-var code-pad">{{ field("tagline") }}</span> =
          <span class="t-str">"{{ project.tagline }}"</span><span class="t-p">,</span>
        </CodeLine>
        <CodeLine :indent="1">
          <span class="t-var code-pad">{{ field("stack") }}</span> = <span class="t-p">{ </span>
          <template v-for="(tech, index) in project.stack" :key="tech">
            <span class="t-str">"{{ tech }}"</span><span v-if="index < project.stack.length - 1" class="t-p">, </span>
          </template>
          <span class="t-p"> },</span>
        </CodeLine>

        <CodeFold :indent="1" tail="},">
          <template #head>
            <span class="t-var code-pad">{{ field(project.type === "Team project" ? "myWork" : "inside") }}</span> = <span class="t-p">{</span>
            <span class="t-com"> // {{ project.type === "Team project" ? "the parts I built" : "what's in it" }}</span>
          </template>

          <CodeLine v-for="item in project.myWork" :key="item" :indent="2">
            <span class="t-str">"{{ item }}"</span><span class="t-p">,</span>
          </CodeLine>
        </CodeFold>

        <CodeLine v-for="link in project.links" :key="link.href" :indent="1">
          <span class="t-var code-pad">{{ field("repo") }}</span> =
          <a :href="link.href" target="_blank" rel="noopener" class="code-link">"{{ link.href.replace("https://", "") }}"</a><span class="t-p">,</span>
        </CodeLine>
        <CodeLine v-if="project.privateNote" :indent="1">
          <span class="t-var code-pad">{{ field("repo") }}</span> =
          <span class="t-type">Repo</span>::<span class="t-var">Private</span><span class="t-p">,</span>
          <span class="t-com"> // {{ project.privateNote.toLowerCase() }}</span>
        </CodeLine>

        <CodeLine :indent="1">
          <span class="t-var code-pad">{{ field("video") }}</span> =
          <template v-if="project.video">
            <span class="t-fn">youtube</span><span class="t-p">(</span><span class="t-str">"{{ project.video }}"</span><span class="t-p">),</span>
          </template>
          <template v-else>
            <span class="t-kw">nullptr</span><span class="t-p">,</span>
            <span class="t-todo"> // TODO: add a video in projectsdata.js</span>
          </template>
        </CodeLine>
        <CodeInlay :indent="1" :label="`${project.id}.preview`">
          <ProjectMedia class="inlay-media" :project="project"></ProjectMedia>
        </CodeInlay>
      </CodeFold>
    </template>
  </CodeEditor>
</template>

<style scoped>
.code-pad {
  white-space: pre;
}

.inlay-media {
  width: min(720px, calc(100cqw - 220px));
  min-width: 260px;
}
</style>
