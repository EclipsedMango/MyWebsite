<script setup>
import SimplePage from "@/components/SimplePage.vue";
import ProjectMedia from "@/components/ProjectMedia.vue";
import GithubIcon from "@/components/Icons/GithubIcon.vue";
import { PROJECTS } from "@/projectsdata.js";
</script>

<template>
  <SimplePage title="Projects" lead="The things I'm proudest of building.">
    <article v-for="project in PROJECTS" :key="project.id" class="simple-card project">
      <header class="project-header">
        <div class="project-title-row">
          <h2 class="simple-heading project-title">{{ project.name }}</h2>
          <span class="project-meta">
            {{ project.type }}<template v-if="project.engine"> that was built on {{ project.engine }}</template>
          </span>
        </div>
        <p class="project-tagline">{{ project.tagline }}</p>
      </header>

      <ProjectMedia :project="project"></ProjectMedia>

      <div class="project-body">
        <div class="project-text">
          <p v-for="(paragraph, index) in project.summary" :key="index">{{ paragraph }}</p>

          <h3 class="section-label">{{ project.type === "Team project" ? "What I worked on" : "What's inside" }}</h3>
          <ul class="work-list">
            <li v-for="item in project.myWork" :key="item">{{ item }}</li>
          </ul>
        </div>

        <aside class="project-side">
          <h3 class="section-label">Built with</h3>
          <ul class="tech-list">
            <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
          </ul>

          <template v-if="project.links.length || project.privateNote">
            <h3 class="section-label">Code</h3>
            <a
              v-for="link in project.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="project-link"
            >
              <GithubIcon class="link-icon"></GithubIcon>
              {{ link.label }}
            </a>
            <p v-if="project.privateNote" class="simple-note">{{ project.privateNote }}</p>
          </template>
        </aside>
      </div>
    </article>
  </SimplePage>
</template>

<style scoped>
.project {
  gap: 20px;
}

.project-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.project-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 14px;
}

.simple-card .project-title {
  font-size: 28px;
}

.project-meta {
  color: var(--simple-fg-muted);
  font-size: 15px;
}

.simple-card .project-tagline {
  color: var(--simple-fg-bright);
  font-size: 17px;
}

.project-body {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 28px;
}

@container (max-width: 760px) {
  .project-body {
    grid-template-columns: minmax(0, 1fr);
  }
}

.project-text {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.project-side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.section-label {
  margin-top: 6px;

  color: var(--simple-fg-muted);
  font-size: 14px;
  font-weight: 400;
}

.work-list {
  display: flex;
  flex-direction: column;
  gap: 8px;

  margin: 0;
  padding-left: 20px;

  color: var(--simple-fg);
  font-size: 15px;
  line-height: 1.55;
}

.work-list li::marker {
  color: var(--simple-accent-start);
}

/* Two columns of bullet points, like the "What I worked on" list. */
.tech-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, max-content));
  gap: 6px 44px;

  margin: 0;
  padding-left: 20px;

  color: var(--simple-fg-bright);
  font-size: 15px;
  line-height: 1.5;
}

.tech-list li::marker {
  color: var(--simple-accent-start);
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: var(--simple-fg);
  font-size: 15px;
  text-decoration: none;
}

.project-link:hover {
  color: var(--simple-fg-bright);
  text-decoration: underline;
  text-underline-offset: 5px;
}

.link-icon {
  width: 20px;
  height: 20px;
}
</style>
