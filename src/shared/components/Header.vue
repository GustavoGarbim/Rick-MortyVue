<script setup lang="ts">
import { useDateTime } from '../helpers/index';

const { dateTime } = useDateTime();
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07110f]/85 text-white shadow-2xl shadow-black/30 backdrop-blur-2xl">
    <div class="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <a href="#top" class="group flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-full border border-lime-300/40 bg-lime-300/10 shadow-[0_0_40px_rgba(132,204,22,0.28)]">
          <span class="h-5 w-5 rounded-full bg-gradient-to-br from-lime-200 via-emerald-400 to-cyan-300 transition-transform duration-300 group-hover:scale-110"></span>
        </span>
        <span class="flex flex-col leading-none">
          <strong class="text-base font-black uppercase tracking-[0.28em] text-lime-100">Multiverse</strong>
          <span class="mt-1 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">Registry</span>
        </span>
      </a>

      <nav class="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm font-semibold text-slate-200 shadow-inner shadow-white/5 md:flex">
        <a href="#apresentacao" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-lime-100">Apresentação</a>
        <a href="#personagens" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-lime-100">Personagens</a>
        <a href="#filtros" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-lime-100">Filtros</a>
      </nav>

      <div class="hidden items-center gap-3 lg:flex">
        <span class="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
          {{ dateTime }}
        </span>
        <a
          href="#personagens"
          class="rounded-full bg-lime-300 px-5 py-2.5 text-sm font-black uppercase tracking-[0.18em] text-slate-950 shadow-lg shadow-lime-900/30 transition hover:bg-lime-200"
        >
          Explorar
        </a>
      </div>
    </div>
  </header>
</template>
