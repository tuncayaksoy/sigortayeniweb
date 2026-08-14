<script setup>
import { RouterLink } from 'vue-router'
import SiteLogo from '@/components/SiteLogo.vue'
</script>

<template>
  <section class="nf">
    <div class="container">
      <SiteLogo variant="light" size="md" />
      <p class="nf__code">404</p>
      <h1>Aradığınız sayfayı bulamadık</h1>
      <p class="nf__text">
        Bağlantı taşınmış ya da hiç var olmamış olabilir. Ana sayfadan devam edebilir
        veya hemen teklif alabilirsiniz.
      </p>
      <div class="nf__actions">
        <RouterLink class="btn btn--primary" to="/">Ana Sayfaya Dön</RouterLink>
        <RouterLink class="btn btn--ghost" to="/teklif">Teklif Al</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf {
  background: radial-gradient(110% 110% at 50% 0%, var(--navy-700), var(--navy-900) 65%);
  color: #fff;
  padding: 90px 0 110px;
  text-align: center;
}

.nf__code {
  font-size: clamp(4rem, 12vw, 7rem);
  font-weight: 800;
  line-height: 1;
  margin: 20px 0 0;
  color: var(--cyan-400);
}

.nf__text {
  max-width: 46ch;
  margin: 0 auto 28px;
  color: rgba(255, 255, 255, 0.72);
}

.nf__actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
