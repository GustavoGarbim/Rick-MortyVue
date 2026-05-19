<script setup lang="ts">
import type { Character } from '../types/Characters';
import { translateGender, translateSpecie, translateStatus } from '../helpers/index';

defineProps<{
  character: Character | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const statusToneMap: Record<Character['status'], string> = {
  Alive: 'border-lime-300/50 bg-lime-300/15 text-lime-100',
  Dead: 'border-rose-300/50 bg-rose-400/15 text-rose-100',
  unknown: 'border-slate-300/40 bg-slate-400/15 text-slate-100'
};
</script>

<template>
  <div
    v-if="isOpen && character"
    class="fixed inset-0 z-[70] flex items-center justify-center bg-[#020403]/85 px-4 py-8 backdrop-blur-xl"
    role="dialog"
    aria-modal="true"
    @click.self="emit('close')"
  >
    <section class="relative grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-lg border border-white/10 bg-[#07110f] text-white shadow-2xl shadow-black/60 md:grid-cols-[0.95fr_1.05fr]">
      <button
        class="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/40 text-xl font-bold text-white transition hover:bg-white hover:text-slate-950"
        type="button"
        aria-label="Fechar modal"
        @click="emit('close')"
      >
        ×
      </button>

      <div class="relative min-h-[320px] overflow-hidden bg-black">
        <img :src="character.image" :alt="character.name" class="h-full min-h-[320px] w-full object-cover md:min-h-full" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#07110f] via-transparent to-transparent md:bg-gradient-to-r"></div>
        <div class="absolute bottom-6 left-6 right-6">
          <span
            class="inline-flex rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.2em]"
            :class="statusToneMap[character.status]"
          >
            {{ translateStatus(character.status) }}
          </span>
        </div>
      </div>

      <div class="overflow-y-auto p-6 sm:p-8 lg:p-10">
        <p class="mb-3 text-xs font-black uppercase tracking-[0.32em] text-cyan-200/70">
          Arquivo interdimensional
        </p>
        <h2 class="text-4xl font-black leading-tight text-lime-50 sm:text-5xl">
          {{ character.name }}
        </h2>

        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <div class="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <span class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Espécie</span>
            <p class="mt-2 text-lg font-bold text-white">{{ translateSpecie(character.species) }}</p>
          </div>

          <div class="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <span class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Gênero</span>
            <p class="mt-2 text-lg font-bold text-white">{{ translateGender(character.gender) }}</p>
          </div>
        </div>

        <div class="mt-8 space-y-5">
          <div class="border-l border-lime-300/40 pl-4">
            <span class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Origem</span>
            <p class="mt-2 text-xl font-bold text-lime-50">{{ character.origin.name }}</p>
          </div>

          <div class="border-l border-cyan-300/40 pl-4">
            <span class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Última localização</span>
            <p class="mt-2 text-xl font-bold text-lime-50">{{ character.location.name }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
