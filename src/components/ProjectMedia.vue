<script setup>
import { computed } from "vue";
import { youtubeEmbedUrl } from "@/projectsdata.js";

const props = defineProps({
  project: { type: Object, required: true },
});

const embedUrl = computed(() => youtubeEmbedUrl(props.project.video));
</script>

<template>
  <div class="project-media">
    <div class="media-frame">
      <iframe
        v-if="embedUrl"
        :src="embedUrl"
        :title="`${project.name} video`"
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
      <div v-else class="media-placeholder">
        <span>video coming soon</span>
      </div>
    </div>

    <div v-if="project.images.length" class="media-gallery">
      <a
        v-for="image in project.images"
        :key="image.src"
        :href="image.src"
        target="_blank"
        rel="noopener"
        class="gallery-item"
      >
        <img :src="image.src" :alt="image.alt" loading="lazy">
      </a>
    </div>
  </div>
</template>

<style scoped>
.project-media {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.media-frame {
  aspect-ratio: 16 / 9;
  width: 100%;

  border-radius: 4px;
  background: #151515;

  overflow: hidden;
}

.media-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.media-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;

  height: 100%;

  color: #6c6c6c;
  font-family: var(--code-font);
  font-size: clamp(18px, 2.4vw, 26px);
}


.media-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 10px;
}

.gallery-item {
  aspect-ratio: 16 / 9;

  border-radius: 4px;
  background: #151515;

  overflow: hidden;
}

.gallery-item img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;

  transition: transform 0.2s ease;
}

.gallery-item:hover img {
  transform: scale(1.04);
}
</style>
