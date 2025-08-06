<script setup lang="ts">
import { RouterLink } from "vue-router";

defineProps(["bot"]);
</script>
<template>
  <div class="card border border-neutral-700 rounded-md p-5">
    <div class="info pb-5">
      <h3>{{ bot.name }}</h3>
      <p class="text-sm text-neutral-500 mt-2">{{ bot.description }}</p>
    </div>
    <div class="footer flex justify-between">
      <div class="next-run flex flex-col text-sm text-neutral-500">
        <span class="">
          Next Run:
          <span class="text-neutral-300">
            {{ new Date(bot.nextRun).toLocaleString() }}
          </span>
        </span>
        <span>
          Schedule:
          <span class="text-neutral-300">
            {{ bot.schedule }}
          </span>
        </span>
      </div>
      <div class="runs flex flex-row-reverse justify-start">
        <router-link
          :to="`/bots/${bot.id}/runs/${run.id}`"
          v-for="run in bot.runs"
        >
          <div class="run">
            <div
              class="rounded-full bg-green-500 w-2 ml-1"
              title="success"
              v-if="run.exitCode === 0"
            >
              &nbsp;
            </div>
            <div
              class="rounded-full bg-yellow-500 w-2 ml-1"
              title="running"
              v-else-if="run.exitCode === null"
            >
              &nbsp;
            </div>
            <div class="rounded-full bg-red-500 w-2 ml-1" title="failed" v-else>
              &nbsp;
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>
