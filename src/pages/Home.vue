<script setup>
import CodeEditor from "@/components/editor/CodeEditor.vue";
import CodeLine from "@/components/editor/CodeLine.vue";
import CodeFold from "@/components/editor/CodeFold.vue";
import CodeInlay from "@/components/editor/CodeInlay.vue";
import CodeHint from "@/components/editor/CodeHint.vue";
import CubeIcon from "@/components/Icons/CubeIcon.vue";
import SimpleHome from "@/pages/simple/SimpleHome.vue";
import { simpleMode } from "@/viewerdata.js";

const GREETING = "Hallo!, welcome this is my website. look around and find some easter eggs!";
</script>

<template>
  <SimpleHome v-if="simpleMode"></SimpleHome>

  <CodeEditor v-else :path="['src', 'pages', 'Home.cpp']">
    <CodeLine><span class="t-mac">#include</span> <span class="t-str">&lt;michael/website.h&gt;</span></CodeLine>
    <CodeLine>
      <span class="t-kw">using namespace </span>
      <CodeHint kind="namespace" signature="michael">
        <span class="t-var">michael</span>
        <template #doc>
          <p>Michael Iordanou, a developer who loves making games and shaders.</p>
          <p>More in <RouterLink to="/about-me">AboutMe.cpp</RouterLink>.</p>
        </template>
      </CodeHint><span class="t-p">;</span>
    </CodeLine>
    <CodeLine></CodeLine>
    <CodeLine><span class="t-com">// everything about me lives in this project. poke around the file tree to navigate.</span></CodeLine>
    <CodeLine></CodeLine>

    <CodeFold run :run-output="[GREETING]">
      <template #head>
        <span class="t-kw">int </span>
        <span class="t-fn">main</span><span class="t-p">(</span>
        <span class="t-kw">int </span><span class="t-param">argc</span><span class="t-p">, </span>
        <span class="t-kw">char </span>*<span class="t-param">argv</span><span class="t-p">[])</span>
        <span class="t-p"> {</span>
      </template>

      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-fn">cout</span> &lt;&lt;
        <span class="t-str">"{{ GREETING }}"</span>
        &lt;&lt; <span class="t-type">std</span>::<span class="t-fn">endl</span><span class="t-p">;</span>
      </CodeLine>
      <CodeLine :indent="1"></CodeLine>

      <CodeLine :indent="1">
        <CodeHint kind="class" signature="Visitor">
          <span class="t-type">Visitor</span>
          <template #doc>
            <p>That's you. Thanks for stopping by!</p>
          </template>
        </CodeHint>
        <span class="t-var"> visitor</span><span class="t-p">;</span>
      </CodeLine>
      <CodeLine :indent="1"></CodeLine>

      <CodeFold :indent="1">
        <template #head>
          <span class="t-kw">if </span><span class="t-p">(</span><span class="t-var">visitor</span><span class="t-p">.</span>
          <CodeHint kind="bool" signature="Visitor::wantsToSeeMyWork() const">
            <span class="t-fn">wantsToSeeMyWork</span>
            <template #doc>
              <p>Returns <code>true</code> if you made it this far. Probably.</p>
            </template>
          </CodeHint><span class="t-p">())</span>
          <span class="t-p"> {</span>
        </template>

        <CodeLine
          :indent="2"
          problem="'featured' is never deleted"
        >
          <span class="t-type">Project</span>* <span class="t-var">featured</span> = <span class="t-kw">new </span><span class="t-type">Project</span><span class="t-p">(</span>
          <CodeHint kind="project" signature="MangoEngine">
            <span class="t-str">"MangoEngine"</span>
            <template #doc>
              <p>A custom engine built on OpenGL. It still needs some work.</p>
              <a class="hint-meta" href="https://github.com/EclipsedMango/MangoEngine" target="_blank" rel="noopener">
                github.com/EclipsedMango/MangoEngine
              </a>
            </template>
          </CodeHint><span class="t-p">);</span>
        </CodeLine>
        <CodeLine :indent="2">
          <span class="t-var">featured</span>-><a
            href="https://github.com/EclipsedMango/MangoEngine"
            target="_blank"
            rel="noopener"
            class="code-link"
          >open</a><span class="t-p">();</span>
          <span class="t-com"> // cool custom engine in opengl, it still needs some work</span>
        </CodeLine>
      </CodeFold>

      <CodeLine :indent="1"></CodeLine>
      <CodeLine :indent="1"><span class="t-com">// every page on the site, click one to open it</span></CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">array</span>&lt;<span class="t-type">Page</span>, <span class="t-num">4</span>&gt; <span class="t-var">pages</span> = <span class="t-p">{ </span>
        <RouterLink to="/about-me" class="code-link">AboutMe</RouterLink><span class="t-p">, </span>
        <RouterLink to="/projects" class="code-link">Projects</RouterLink><span class="t-p">, </span>
        <RouterLink to="/services" class="code-link">Services</RouterLink><span class="t-p">, </span>
        <RouterLink to="/contact" class="code-link">Contact</RouterLink>
        <span class="t-p"> };</span>
      </CodeLine>
      <CodeLine :indent="1">
        <span class="t-type">std</span>::<span class="t-type">vector</span>&lt;<span class="t-type">Link</span>&gt; <span class="t-var">links</span> = <span class="t-p">{ </span>
        <a href="https://github.com/EclipsedMango" target="_blank" rel="noopener" class="code-link" title="github.com/EclipsedMango">github</a><span class="t-p">, </span>
        <a href="https://www.linkedin.com/in/michael-iordanou-79126237a/" target="_blank" rel="noopener" class="code-link" title="linkedin.com/in/michael-iordanou">linkedin</a>
        <span class="t-p"> };</span>
      </CodeLine>
      <CodeLine :indent="1"></CodeLine>
      <CodeLine :indent="1"><span class="t-kw">return </span><span class="t-num">0</span><span class="t-p">;</span></CodeLine>
    </CodeFold>
  </CodeEditor>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 14px;
  max-width: 900px;
}

.project-card-icon {
  width: 124px;
  height: 84px;
}

.project-card img {
  flex: 0 0 96px;

  padding: 10px;
  border: 1px solid var(--ide-border);
  border-radius: 6px;
  background-color: var(--ide-bar);
}

.project-copy {
  min-width: 0;
}
</style>
