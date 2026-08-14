<script setup>
/**
 * Tek dosyada toplanmış ince çizgili ikon seti.
 * Logodaki çizgi kalınlığına yakın durması için stroke-width 1.7 kullanılıyor.
 */
const paths = {
  car: 'M5 17h14M4 17v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2m10 0v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2M3 17v-4.2a2 2 0 0 1 .2-.9l2.1-4.2A2 2 0 0 1 7.1 6.6h9.8a2 2 0 0 1 1.8 1.1l2.1 4.2c.13.28.2.59.2.9V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm3.5-3.5h.01m10.99 0h.01',
  road: 'M8 3 4 21m12-18 4 18m-8-16v3m0 4v3m0 4v3',
  heart:
    'M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.4a4.5 4.5 0 0 1 7.5 3.1c0 5.4-7.5 10-7.5 10Zm-6-9.2h3l1.5-3 2 6 1.5-3H18',
  home: 'M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-9.5Z',
  shield: 'M12 3.2 5 6v6c0 4.3 2.9 7.6 7 8.8 4.1-1.2 7-4.5 7-8.8V6l-7-2.8Zm-2.4 8.6 1.8 1.8 3.4-3.6',
  plane: 'M10.5 20.5 12 15l7.5-2.2a2 2 0 0 0-.4-3.9l-4.4-.5-3-4.6a1.5 1.5 0 0 0-2.7.4L7.5 9.6 3.7 11a1 1 0 0 0-.1 1.8l3.7 2 .6 4a1 1 0 0 0 1.8.4l2.1-2.9',
  store:
    'M4 9.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5M3.2 9.5h17.6l-1.4-4.2a1 1 0 0 0-1-.7H5.6a1 1 0 0 0-1 .7L3.2 9.5Zm4.3 0a2.4 2.4 0 1 0 4.8 0m0 0a2.4 2.4 0 1 0 4.8 0M9.5 20v-5h5v5',
  user: 'M12 12.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7.5 7.5a7.5 7.5 0 0 1 15 0',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5.2-1.8L21 21',
  compare: 'M4 7h7M4 7l3-3M4 7l3 3m13 7h-7m7 0-3-3m3 3-3 3',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13.5V12l3.5 2',
  phone:
    'M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z',
  mail: 'M4 5.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm-.6.6 8.6 6.4 8.6-6.4',
  pin: 'M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  chat: 'M20 15.5a2 2 0 0 1-2 2H8l-4 3.5v-15a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9.5ZM8.5 9h7m-7 3.5h4',
  wallet:
    'M3.5 7.5A2 2 0 0 1 5.5 5.5h11a2 2 0 0 1 2 2m-15 0v10a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3m-17-7h17m0 7h-3.5a1.75 1.75 0 1 1 0-3.5H20.5v3.5Z',
  lock: 'M7 10.5V8a5 5 0 0 1 10 0v2.5M6 10.5h12a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8.5a1 1 0 0 1 1-1Z',
  star: 'm12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8L12 4Z',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  headset:
    'M4.5 15v-3a7.5 7.5 0 0 1 15 0v3M4.5 13.5h1.8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Zm13.2 0h1.8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1.8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Zm1.8 5.5a3 3 0 0 1-3 3H13'
}

defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 }
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="paths[name] || paths.check" />
  </svg>
</template>
