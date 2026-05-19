<script setup lang="ts">
import type { Character } from '../types/Characters';
import { translateGender, translateSpecie, translateStatus } from '../helpers/index';

defineProps<{
  character: Character;
}>();

const emit = defineEmits<{
  (e: 'select', character: Character): void;
}>();

const statusToneMap: Record<Character['status'], string> = {
  Alive: 'bg-lime-300 text-slate-950 shadow-lime-300/20',
  Dead: 'bg-rose-400 text-white shadow-rose-400/20',
  unknown: 'bg-slate-500 text-white shadow-slate-500/20'
};
</script>

<template>
  <article
    class="group relative flex min-h-[420px] cursor-pointer flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] text-white shadow-2xl shadow-black/25 outline-none transition duration-300 hover:-translate-y-1 hover:border-lime-300/50 hover:bg-white/[0.07] focus-visible:border-lime-300"
    tabindex="0"
    @click="emit('select', character)"
    @keydown.enter="emit('select', character)"
  >
    <div class="relative h-72 overflow-hidden">
      <img
        :src="character.image"
        :alt="character.name"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-[#07110f] via-[#07110f]/20 to-transparent"></div>
      <div class="absolute left-4 top-4 flex items-center gap-2">
        <span
          class="rounded-full px-3 py-1 text-xs font-black uppercase tracking-[0.18em] shadow-lg"
          :class="statusToneMap[character.status]"
        >
          {{ translateStatus(character.status) }}
        </span>
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-5 p-5">
      <div>
        <p class="mb-2 text-xs font-black uppercase tracking-[0.24em] text-cyan-200/70">
          {{ translateSpecie(character.species) }} · {{ translateGender(character.gender) }}
        </p>
        <h3 class="line-clamp-2 text-2xl font-black leading-tight text-lime-50">
          {{ character.name }}
        </h3>
      </div>

      <dl class="mt-auto grid gap-3 text-sm">
        <div class="border-l border-lime-300/40 pl-3">
          <dt class="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Origem</dt>
          <dd class="mt-1 truncate font-semibold text-slate-100">{{ character.origin.name }}</dd>
        </div>
        <div class="border-l border-cyan-300/40 pl-3">
          <dt class="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Localização</dt>
          <dd class="mt-1 truncate font-semibold text-slate-100">{{ character.location.name }}</dd>
        </div>
      </dl>

      <span class="inline-flex items-center justify-between border-t border-white/10 pt-4 text-sm font-black uppercase tracking-[0.18em] text-lime-200">
        Ver dossiê
        <span aria-hidden="true" class="transition duration-300 group-hover:translate-x-1">→</span>
      </span>
    </div>
  </article>
</template>
