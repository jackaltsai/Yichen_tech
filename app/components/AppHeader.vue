<script setup lang="ts">
import { ref } from 'vue'
import { siteConfig } from '~/config/site'

const navLinks = [
  { label: '痛點', href: '#pain' },
  { label: '三大支柱', href: '#pillars' },
  { label: '運作方式', href: '#how' },
  { label: '適用對象', href: '#who' },
  { label: '實際體驗', href: '#demo' },
  { label: 'FAQ', href: '#faq' },
]

const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="header">
    <div class="header-bar container">
      <div class="nav-brand">
        <span>億辰科技</span>
        <span class="nav-brand-sub">品牌人格 AI 客服</span>
      </div>

      <nav class="nav-links" aria-label="主要導覽">
        <a v-for="link in navLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <a href="#contact" class="btn btn-primary nav-cta">預約諮詢</a>

      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        aria-label="開啟選單"
        @click="menuOpen = !menuOpen"
      >
        <span />
        <span />
        <span />
      </button>
    </div>

    <div v-if="menuOpen" id="mobile-menu" class="mobile-menu">
      <a v-for="link in navLinks" :key="link.href" :href="link.href" @click="closeMenu">{{ link.label }}</a>
      <a href="#contact" class="btn btn-primary btn-block" @click="closeMenu">預約諮詢</a>
    </div>

    <div class="sticky-cta">
      <a :href="siteConfig.lineUrl" class="btn btn-primary btn-block">加 LINE 體驗</a>
      <a href="#contact" class="btn btn-ghost btn-block">預約諮詢</a>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
}

.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 14px 32px;
  background: color-mix(in srgb, var(--color-bg) 88%, transparent);
  backdrop-filter: blur(10px);
}

.nav-brand {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font: 500 16px/1 var(--font-heading);
  margin-right: auto;
}

.nav-brand-sub {
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--color-neutral-500);
  font-weight: 400;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 13.5px;
  color: var(--color-neutral-400);
}

.nav-links a {
  color: inherit;
  text-decoration: none;
  transition: color 150ms ease-out;
}

.nav-links a:hover {
  color: var(--color-accent-300);
}

.nav-cta {
  font-size: 13.5px;
  flex: none;
}

.menu-toggle {
  display: none;
  flex: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  background: transparent;
  border: 1px solid var(--color-divider);
  border-radius: var(--radius-md);
  cursor: pointer;
}

.menu-toggle span {
  display: block;
  height: 1.5px;
  margin: 0 8px;
  background: var(--color-text);
}

.mobile-menu {
  display: none;
}

.sticky-cta {
  display: none;
}

@media (max-width: 767px) {
  .header-bar {
    padding: 14px 20px;
  }

  .nav-links,
  .nav-cta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 16px 20px 20px;
    background: var(--color-bg);
    border-top: 1px solid var(--color-divider);
  }

  .mobile-menu a:not(.btn) {
    color: var(--color-neutral-300);
    text-decoration: none;
    font-size: 14.5px;
  }

  .sticky-cta {
    display: flex;
    gap: 10px;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 20;
    padding: 12px 20px calc(12px + env(safe-area-inset-bottom));
    background: color-mix(in srgb, var(--color-bg) 92%, transparent);
    backdrop-filter: blur(10px);
    border-top: 1px solid var(--color-divider);
  }
}
</style>
