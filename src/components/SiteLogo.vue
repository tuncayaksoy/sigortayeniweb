<script setup>
/**
 * Logonun vektör karşılığı: "sigorta" düz, "yeni" turkuaz ve kalın, ".com" küçük.
 * variant="light" koyu zeminde (footer, hero), "dark" açık zeminde kullanılır.
 */
defineProps({
  variant: { type: String, default: 'dark' },
  size: { type: String, default: 'md' }
})
</script>

<template>
  <span class="logo" :class="[`logo--${variant}`, `logo--${size}`]">
    <span class="logo__sigorta">sigorta</span><span class="logo__yeni">yeni</span
    ><span class="logo__com">.com</span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: baseline;
  font-weight: 300;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
}

.logo--sm {
  font-size: 1.35rem;
}
.logo--md {
  font-size: 1.7rem;
}
.logo--lg {
  font-size: clamp(2.2rem, 5vw, 3.4rem);
}

.logo__sigorta {
  font-weight: 300;
}

.logo__yeni {
  font-weight: 800;
  color: var(--cyan-400);
}

.logo__com {
  font-size: 0.46em;
  font-weight: 400;
  margin-left: 0.06em;
  letter-spacing: 0;
}

.logo--dark {
  color: var(--navy-800);
}

.logo--dark .logo__yeni {
  color: var(--cyan-600);
}

.logo--light {
  color: #fff;
}

.logo--light .logo__yeni {
  color: var(--cyan-400);
}
</style>
