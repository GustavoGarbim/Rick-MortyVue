<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue';
import { useCharacterStore } from '../shared/stores/useCharacterStore';
import CharacterCard from '../shared/components/CharacterCard.vue';
import CharacterModal from '../shared/components/CharacterModal.vue';
import mortyImage from '../assets/img/morty.png';

const store = useCharacterStore();

const filters = reactive({
  name: '',
  status: '',
  species: '',
  gender: ''
});

const statusOptions = [
  { value: 'alive', label: 'Vivo' },
  { value: 'dead', label: 'Morto' },
  { value: 'unknown', label: 'Desconhecido' }
];

const speciesOptions = [
  { value: 'human', label: 'Humano' },
  { value: 'alien', label: 'Alienígena' },
  { value: 'humanoid', label: 'Humanoide' },
  { value: 'mythological creature', label: 'Criatura mitológica' },
  { value: 'animal', label: 'Animal' },
  { value: 'robot', label: 'Robô' },
  { value: 'cronenberg', label: 'Cronenberg' },
  { value: 'disease', label: 'Doença' },
  { value: 'poopybutthole', label: 'Poopybutthole' },
  { value: 'unknown', label: 'Desconhecido' }
];

const genderOptions = [
  { value: 'male', label: 'Masculino' },
  { value: 'female', label: 'Feminino' },
  { value: 'genderless', label: 'Sem gênero' },
  { value: 'unknown', label: 'Desconhecido' }
];

const activeFiltersCount = computed(() => Object.values(filters).filter(Boolean).length);

onMounted(() => {
  store.loadCharacters(1);
});

const handleApplyFilters = () : void => {
  store.applyFilters(filters);
};

const handleClearFilters = () : void => {
  filters.name = '';
  filters.status = '';
  filters.species = '';
  filters.gender = '';
  store.applyFilters(filters);
};

const goToPage = (page: number) : void => {
  if (page >= 1 && page <= store.totalPages) {
    store.loadCharacters(page);
    window.scrollTo({ top: document.getElementById('personagens')?.offsetTop ?? 0, behavior: 'smooth' });
  }
};
</script>

<template>
  <div id="top" class="min-h-screen overflow-hidden bg-[#020403] text-slate-100">
    <section id="apresentacao" class="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div class="portal-ambient absolute inset-0"></div>
      <div class="cosmic-grid absolute inset-0 opacity-50"></div>

      <div class="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div class="max-w-3xl">
          <p class="mb-5 inline-flex rounded-full border border-lime-300/25 bg-lime-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-lime-100 shadow-lg shadow-lime-950/30">
            Central interdimensional
          </p>

          <h1 class="text-5xl font-black leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            Rick and Morty
            <span class="block text-lime-300">Multiverse Registry</span>
          </h1>

          <p class="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Um catálogo cinematográfico para explorar personagens, status, espécies e localizações através de um painel digno da Cidadela.
          </p>

          <div class="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#personagens"
              class="inline-flex items-center justify-center rounded-full bg-lime-300 px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-slate-950 shadow-2xl shadow-lime-950/40 transition hover:bg-lime-200"
            >
              Explorar personagens
            </a>
            <a
              href="#filtros"
              class="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-white transition hover:border-cyan-200/60 hover:bg-cyan-200/10"
            >
              Refinar busca
            </a>
          </div>

          <dl class="mt-12 grid gap-4 sm:grid-cols-3">
            <div class="border-l border-lime-300/40 pl-4">
              <dt class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Indexados</dt>
              <dd class="mt-2 text-3xl font-black text-lime-100">{{ store.totalCharacters || '...' }}</dd>
            </div>
            <div class="border-l border-cyan-300/40 pl-4">
              <dt class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Páginas</dt>
              <dd class="mt-2 text-3xl font-black text-cyan-100">{{ store.totalPages || '...' }}</dd>
            </div>
            <div class="border-l border-amber-200/40 pl-4">
              <dt class="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Nesta tela</dt>
              <dd class="mt-2 text-3xl font-black text-amber-100">{{ store.characters.length }}</dd>
            </div>
          </dl>
        </div>

        <div class="relative mx-auto w-full max-w-[520px]">
          <div class="portal-ring absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
          <div class="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.05] p-5 shadow-2xl shadow-black/50 backdrop-blur">
            <div class="rounded-lg border border-lime-300/15 bg-[#07110f] p-4">
              <img :src="mortyImage" alt="Morty em destaque" class="mx-auto h-[360px] w-full object-contain drop-shadow-[0_24px_60px_rgba(132,204,22,0.22)]" />
            </div>
            <div class="mt-4 grid grid-cols-3 gap-3 text-center">
              <div class="rounded-lg border border-white/10 bg-black/20 p-3">
                <span class="block text-xs font-black uppercase tracking-[0.2em] text-slate-400">Status</span>
                <strong class="mt-1 block text-sm text-lime-100">Online</strong>
              </div>
              <div class="rounded-lg border border-white/10 bg-black/20 p-3">
                <span class="block text-xs font-black uppercase tracking-[0.2em] text-slate-400">Portal</span>
                <strong class="mt-1 block text-sm text-cyan-100">Aberto</strong>
              </div>
              <div class="rounded-lg border border-white/10 bg-black/20 p-3">
                <span class="block text-xs font-black uppercase tracking-[0.2em] text-slate-400">Modo</span>
                <strong class="mt-1 block text-sm text-amber-100">Busca</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="personagens" class="relative border-t border-white/10 bg-[#06100e] px-4 py-14 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p class="mb-3 text-xs font-black uppercase tracking-[0.28em] text-cyan-200/70">Catálogo</p>
            <h2 class="text-4xl font-black text-white sm:text-5xl">Personagens encontrados</h2>
          </div>

          <div class="flex flex-wrap gap-3 text-sm font-bold">
            <span class="rounded-full border border-lime-300/25 bg-lime-300/10 px-4 py-2 text-lime-100">
              {{ activeFiltersCount }} filtros ativos
            </span>
            <span class="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-slate-200">
              Página {{ store.currentPage || 1 }} de {{ store.totalPages || 1 }}
            </span>
          </div>
        </div>

        <div class="grid gap-8 lg:grid-cols-[340px_1fr]">
          <aside id="filtros" class="h-fit rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/25 backdrop-blur lg:sticky lg:top-24">
            <div class="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <h3 class="text-lg font-black text-white">Filtros</h3>
                <p class="mt-1 text-sm text-slate-400">Refine o multiverso</p>
              </div>
              <span class="grid h-10 w-10 place-items-center rounded-full bg-lime-300 text-sm font-black text-slate-950">
                {{ activeFiltersCount }}
              </span>
            </div>

            <div class="grid gap-4">
              <label class="grid gap-2 text-sm font-bold text-slate-300">
                Nome do personagem
                <input
                  v-model="filters.name"
                  type="text"
                  placeholder="Rick Sanchez"
                  class="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                  @keyup.enter="handleApplyFilters"
                />
              </label>

              <label class="grid gap-2 text-sm font-bold text-slate-300">
                Status
                <select
                  v-model="filters.status"
                  class="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                >
                  <option value="">Todos</option>
                  <option v-for="option in statusOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </label>

              <label class="grid gap-2 text-sm font-bold text-slate-300">
                Espécie
                <select
                  v-model="filters.species"
                  class="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                >
                  <option value="">Todas</option>
                  <option v-for="option in speciesOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </label>

              <label class="grid gap-2 text-sm font-bold text-slate-300">
                Gênero
                <select
                  v-model="filters.gender"
                  class="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                >
                  <option value="">Todos</option>
                  <option v-for="option in genderOptions" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
              </label>
            </div>

            <div class="mt-6 grid gap-3">
              <button
                class="rounded-full bg-lime-300 px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-slate-950 shadow-lg shadow-lime-950/30 transition hover:bg-lime-200"
                type="button"
                @click="handleApplyFilters"
              >
                Aplicar filtros
              </button>
              <button
                class="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
                type="button"
                @click="handleClearFilters"
              >
                Limpar seleção
              </button>
            </div>
          </aside>

          <main class="min-w-0">
            <div v-if="store.isLoading" class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <div v-for="item in 6" :key="item" class="h-[420px] animate-pulse rounded-lg border border-white/10 bg-white/[0.05]"></div>
            </div>

            <div v-else-if="store.error" class="rounded-lg border border-rose-300/20 bg-rose-500/10 p-8 text-center shadow-2xl shadow-black/20">
              <p class="text-xl font-black text-rose-100">{{ store.error }}</p>
              <button
                class="mt-6 rounded-full bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.18em] text-slate-950 transition hover:bg-rose-100"
                type="button"
                @click="handleClearFilters"
              >
                Resetar filtros
              </button>
            </div>

            <div v-else class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <CharacterCard
                v-for="character in store.characters"
                :key="character.id"
                :character="character"
                @select="store.openModal"
              />
            </div>

            <div v-if="!store.isLoading && !store.error && store.totalPages > 1" class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
              <button
                class="rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/10 disabled:opacity-40"
                :disabled="store.currentPage === 1"
                type="button"
                @click="goToPage(store.currentPage - 1)"
              >
                Anterior
              </button>

              <span class="text-sm font-bold text-slate-300">
                Página <strong class="text-lime-200">{{ store.currentPage }}</strong> de <strong class="text-white">{{ store.totalPages }}</strong>
              </span>

              <button
                class="rounded-full bg-lime-300 px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-slate-950 transition hover:bg-lime-200 disabled:opacity-40"
                :disabled="store.currentPage === store.totalPages"
                type="button"
                @click="goToPage(store.currentPage + 1)"
              >
                Próxima
              </button>
            </div>
          </main>
        </div>
      </div>
    </section>

    <CharacterModal
      :is-open="store.isModalOpen"
      :character="store.selectedCharacter"
      @close="store.closeModal"
    />
  </div>
</template>
