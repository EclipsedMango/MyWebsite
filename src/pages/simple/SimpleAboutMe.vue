<script setup>
import SimplePage from "@/components/SimplePage.vue";
import GithubIcon from "@/components/Icons/GithubIcon.vue";
import { ABOUT, INTERESTS, SKILL_GROUPS, availability } from "@/aboutdata.js";
</script>

<template>
  <SimplePage title="About me" :lead="ABOUT.role">
    <div class="intro-grid">
      <section class="simple-card intro">
        <span class="card-label gradient-text">whoami</span>
        <p class="intro-lead">
          I'm {{ ABOUT.name }}, a recent graduate of {{ ABOUT.school }}
          (the {{ ABOUT.schoolFull }}), and I'm looking for work.
        </p>
        <p>
          I love graphics programming and game development, and most of my projects focus on those two things.
        </p>
      </section>

      <section class="simple-card status">
        <span class="card-label gradient-text">status</span>
        <p class="status-line">
          <span class="status-dot"></span>
          {{ availability || "Looking for work" }}
        </p>
        <p class="simple-note">{{ ABOUT.education }}.</p>
        <RouterLink to="/contact" class="status-button">Get in touch</RouterLink>
      </section>
    </div>

    <p class="prompt"><span class="simple-muted">~ $</span> cat interests.txt</p>

    <div class="interests">
      <section v-for="interest in INTERESTS" :key="interest.id" class="simple-card interest">
        <h2 class="simple-heading">{{ interest.label }}</h2>
        <p>{{ interest.blurb }}</p>
      </section>
    </div>

    <p class="prompt"><span class="simple-muted">~ $</span> ls skills/</p>

    <section class="simple-card">
      <div class="skill-groups">
        <div v-for="group in SKILL_GROUPS" :key="group.code" class="skill-group">
          <h2 class="skill-label">{{ group.label }}</h2>
          <ul class="chips">
            <li v-for="item in group.items" :key="item" class="chip">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="simple-card more">
      <p>
        Want to see what I've made? Have a look at
        <RouterLink to="/projects" class="simple-link">Projects.cpp</RouterLink>
        or my GitHub.
      </p>
      <a class="github-link" href="https://github.com/EclipsedMango" target="_blank" rel="noopener">
        <GithubIcon class="github-icon"></GithubIcon>
        EclipsedMango
      </a>
    </section>
  </SimplePage>
</template>

<style scoped>
.intro-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 22px;
}

@container (max-width: 760px) {
  .intro-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.card-label {
  font-size: 17px;
}

.intro p {
  color: var(--simple-fg);
}

.simple-card .intro-lead {
  color: var(--simple-fg-bright);
  font-size: 18px;
}

.status-line {
  display: flex;
  align-items: center;
  gap: 10px;
}

.simple-card .status-line {
  color: var(--simple-fg-bright);
  font-size: 17px;
}

.status-dot {
  flex: 0 0 10px;
  width: 10px;
  height: 10px;

  border-radius: 50%;
  background: var(--simple-accent-end);
  box-shadow: 0 0 0 4px rgba(123, 254, 204, 0.15);
}

.status-button {
  align-self: flex-start;
  margin-top: auto;
  padding: 8px 16px;

  border: 1px solid var(--ide-border);
  border-radius: 4px;
  background: var(--simple-panel-inner);

  color: var(--simple-fg-bright);
  font-size: 15px;
  text-decoration: none;

  transition: border-color 0.15s ease;
}

.status-button:hover {
  border-color: var(--simple-accent-start);
}

.prompt {
  margin-bottom: -8px;
  font-size: 16px;
}

.interests {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

@container (max-width: 560px) {
  .interests {
    grid-template-columns: minmax(0, 1fr);
  }
}

.interest p {
  color: var(--simple-fg-muted);
}

.skill-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 28px;
}

@container (max-width: 560px) {
  .skill-groups {
    grid-template-columns: minmax(0, 1fr);
  }
}

.skill-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.simple-card .skill-label {
  color: var(--simple-fg-muted);
  font-size: 14px;
  font-weight: 400;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  margin: 0;
  padding: 0;
  list-style: none;
}

.chip {
  padding: 5px 12px;

  border-radius: 4px;
  background: var(--simple-panel-inner);

  color: var(--simple-fg-bright);
  font-size: 15px;
}

.more {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.github-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: var(--simple-fg);
  font-size: 15px;
  text-decoration: none;
}

.github-link:hover {
  color: var(--simple-fg-bright);
  text-decoration: underline;
  text-underline-offset: 5px;
}

.github-icon {
  width: 20px;
  height: 20px;
}
</style>
