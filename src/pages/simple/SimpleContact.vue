<script setup>
import { reactive, ref } from "vue";
import SimplePage from "@/components/SimplePage.vue";
import GithubIcon from "@/components/Icons/GithubIcon.vue";
import LinkedinIcon from "@/components/Icons/LinkedinIcon.vue";
import MailIcon from "@/components/Icons/MailIcon.vue";
import LinkFileIcon from "@/components/Icons/LinkFileIcon.vue";
import { CONTACT_METHODS, CONTACT_STATUS, contactEmail, copyValue, mailtoLink } from "@/contactdata.js";

const ICONS = {
  email: MailIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

const message = reactive({ name: "", subject: "", body: "" });

const copiedId = ref(null);
let copiedTimer = null;

async function copy(method) {
  try {
    await navigator.clipboard.writeText(copyValue(method));
    copiedId.value = method.id;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => (copiedId.value = null), 1500);
  } catch {
  }
}

function send() {
  window.location.href = mailtoLink(message);
}
</script>

<template>
  <SimplePage title="Contact" lead="How to get in touch with me.">
    <div class="contact-grid">
      <section class="simple-card">
        <h2 class="simple-heading">Reach me</h2>

        <ul class="method-list">
          <li v-for="method in CONTACT_METHODS" :key="method.id" class="method">
            <span class="method-icon">
              <component :is="ICONS[method.id] ?? LinkFileIcon"></component>
            </span>

            <span class="method-text">
              <span class="method-label">{{ method.label }}</span>
              <a
                v-if="method.value && method.href"
                :href="method.href"
                class="simple-link method-value"
                :target="method.href.startsWith('mailto:') ? undefined : '_blank'"
                rel="noopener"
              >{{ method.value }}</a>
              <span v-else-if="method.value" class="method-value">{{ method.value }}</span>
              <span v-else class="method-value missing">not added yet</span>
            </span>

            <button
              v-if="method.value"
              class="copy-button"
              type="button"
              :title="`Copy ${method.label}`"
              @click="copy(method)"
            >
              {{ copiedId === method.id ? "copied" : "copy" }}
            </button>
          </li>
        </ul>
      </section>

      <section class="simple-card">
        <h2 class="simple-heading">Status</h2>

        <dl class="status-list">
          <div v-for="item in CONTACT_STATUS" :key="item.id" class="status-row">
            <dt>{{ item.label }}</dt>
            <dd :class="{ missing: !item.value }">{{ item.value || "not added yet" }}</dd>
          </div>
        </dl>
      </section>
    </div>

    <section class="simple-card">
      <h2 class="simple-heading">Send a message</h2>
      <p class="simple-note">Write it here and it opens in your own mail app, ready to send.</p>

      <form class="message-form" @submit.prevent="send">
        <div class="form-row">
          <label class="field">
            <span class="field-label">Your name</span>
            <input v-model="message.name" type="text" autocomplete="name" :disabled="!contactEmail">
          </label>

          <label class="field">
            <span class="field-label">Subject</span>
            <input v-model="message.subject" type="text" :disabled="!contactEmail">
          </label>
        </div>

        <label class="field">
          <span class="field-label">Message</span>
          <textarea v-model="message.body" rows="6" :disabled="!contactEmail"></textarea>
        </label>

        <div class="form-actions">
          <button class="send-button" type="submit" :disabled="!contactEmail">Open in mail app</button>
          <span v-if="!contactEmail" class="simple-note">The form turns on once an email address is added.</span>
        </div>
      </form>
    </section>
  </SimplePage>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 22px;
}

@container (max-width: 760px) {
  .contact-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.method-list {
  display: flex;
  flex-direction: column;
  gap: 10px;

  margin: 0;
  padding: 0;
  list-style: none;
}

.method {
  display: flex;
  align-items: center;
  gap: 14px;

  padding: 10px 12px;

  border-radius: 4px;
  background: var(--simple-panel-inner);
}

.method-icon {
  display: grid;
  place-items: center;

  flex: 0 0 36px;
  width: 36px;
  height: 36px;

  border-radius: 4px;
  background: var(--simple-panel);

  color: var(--simple-fg);
}

.method-icon :deep(svg) {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.method-text {
  display: flex;
  flex-direction: column;
  gap: 2px;

  flex: 1;
  min-width: 0;
}

.method-label {
  color: var(--simple-fg-muted);
  font-size: 13px;
}

.method-value {
  width: fit-content;
  max-width: 100%;

  color: var(--simple-fg-bright);
  font-size: 15px;
  overflow-wrap: anywhere;
}

.missing,
.status-row dd.missing {
  color: var(--simple-fg-muted);
  font-style: italic;
}

.copy-button,
.send-button {
  border: 1px solid var(--ide-border);
  border-radius: 4px;
  background: var(--simple-panel);

  color: var(--simple-fg);
  font-family: var(--simple-font);

  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.copy-button {
  flex: 0 0 auto;
  padding: 4px 10px;
  font-size: 13px;
}

.copy-button:hover,
.send-button:not(:disabled):hover {
  border-color: var(--simple-accent-start);
  color: var(--simple-fg-bright);
}

.status-list {
  display: flex;
  flex-direction: column;
  gap: 14px;

  margin: 0;
}

.status-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.status-row dt {
  color: var(--simple-fg-muted);
  font-size: 13px;
}

.status-row dd {
  margin: 0;

  color: var(--simple-fg-bright);
  font-size: 15px;
}


.message-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 14px;
}

@container (max-width: 560px) {
  .form-row {
    grid-template-columns: minmax(0, 1fr);
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  color: var(--simple-fg-muted);
  font-size: 13px;
}

.field input,
.field textarea {
  padding: 10px 12px;

  border: 1px solid transparent;
  border-radius: 4px;
  background: var(--simple-panel-inner);

  color: var(--simple-fg-bright);
  font-family: var(--simple-font);
  font-size: 15px;

  transition: border-color 0.15s ease;
}

.field textarea {
  min-height: 120px;
  resize: vertical;
}

.field input:focus,
.field textarea:focus {
  border-color: var(--simple-accent-start);
  outline: none;
}

.field input:disabled,
.field textarea:disabled {
  background: var(--simple-panel-empty);
  cursor: not-allowed;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.send-button {
  padding: 10px 18px;
  font-size: 15px;
}

.send-button:disabled {
  color: var(--simple-fg-faint);
  cursor: not-allowed;
}
</style>
