<script setup>
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

function reboot() {
  router.push("/");
}

function onKeydown(event) {
  if (!event.ctrlKey && !event.metaKey && !event.altKey) {
    reboot();
  }
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div class="terminal-container" @click="reboot">
    <p>System halted.</p>
    <p>Press any key or tap to reboot.</p>
    <span class="caret"></span>
  </div>
</template>

<style scoped>
.terminal-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-start;
  justify-content: flex-start;

  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;

  background-color: #000000;
  color: #ffffff;
  padding: 2rem 2rem;
  font-family: 'Courier New', Courier, monospace;
  box-sizing: border-box;
}

.caret {
  width: 1.0em;
  height: 0.4em;
  background-color: #ffffff;

  animation: blink 1s step-end infinite;
}

@keyframes blink {
  from, to {
    background-color: transparent;
  }
  50% {
    background-color: #ffffff;
  }
}
</style>