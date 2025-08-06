<script setup lang="ts">
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { ref } from "vue";

const route = useRoute();
const { runId, botId } = route.params;
const runData = ref<any>(null);
onMounted(async () => {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/api/bots/${botId}/runs/${runId}`
  );
  runData.value = await response.json();
  console.log(runData.value);
});
</script>
<template>
  <div
    class="info w-128 m-auto rounded-md text-neutral-500 py-5"
    v-if="runData"
  >
    <div class="row flex justify-between px-3 py-1">
      <span class="">Start Time</span>
      <span class="">{{ new Date(runData.start_ts).toLocaleString() }}</span>
    </div>
    <div class="row flex justify-between px-3 py-1">
      <span class="">Exit Code</span>
      <span class="">{{ runData.exitCode }}</span>
    </div>
    <div class="row flex justify-between px-3 py-1">
      <span class="">End Time</span>
      <span class="">{{
        runData.end_ts ? new Date(runData.end_ts).toLocaleString() : ""
      }}</span>
    </div>
  </div>
  <div class="logs-container w-128 m-auto">
    <h3 class="m-3">Logs</h3>
    <pre
      class="bg-neutral-900 rounded-md p-5 text-neutral-400 max-h-128 overflow-y-auto mb-10"
      v-if="runData"
      >{{ runData.logs.trim() }}</pre
    >
    <h3 class="m-3">Error Logs</h3>
    <pre
      class="bg-neutral-900 rounded-md p-5 text-neutral-400 max-h-128 overflow-y-auto mb-10"
      v-if="runData"
      >{{ runData.errorLogs.trim() }}</pre
    >
  </div>
</template>
