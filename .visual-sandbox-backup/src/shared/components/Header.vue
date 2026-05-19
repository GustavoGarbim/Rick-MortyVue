<script setup lang="ts">
import { useDateTime } from '../helpers/index';

const { dateTime } = useDateTime();
</script>

<template>
  <header
    class="flex items-center justify-between px-6 h-16 bg-gray-900 text-white shadow-lg fixed w-full top-0 z-50 border-b border-green-500/20">
    <div class="flex items-center gap-3">
      <span class="text-2xl drop-shadow-md">📺</span>
      <h1
        class="text-xl md:text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
        Rick and Morty
      </h1>
    </div>

    <div class="hidden sm:flex items-center text-sm px-4 py-1.5 rounded-full text-green-300 shadow-inner">
      ⏱️ {{ dateTime }}
    </div>
  </header>
</template>
