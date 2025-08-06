<script setup lang="ts">
import { onMounted, ref } from "vue";
import botCard from "@/components/bot-card.vue";

const bots = ref<any>([]);

onMounted(async () => {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/bots`);
  bots.value = await response.json();
});
</script>
<template>
  <div class="bots-container w-128 m-auto">
    <bot-card :bot="bot" v-for="bot in bots"></bot-card>
  </div>
</template>
