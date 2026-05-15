import { onMounted, onUnmounted, ref, type Ref } from 'vue';

interface UseDateTimeReturn {
  dateTime: Ref<string>
}

export function useDateTime(): UseDateTimeReturn {
  const dateTime = ref<string>('');
  let intervalId: number | null = null;

  function updateDateTime(): void {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };
    dateTime.value = now.toLocaleDateString('pt-BR', options);
  }

  onMounted(() => {
    updateDateTime();
    intervalId = window.setInterval(updateDateTime, 1000);
  });

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId);
  });

  return {
    dateTime,
  };
}
