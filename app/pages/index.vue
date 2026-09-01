<script setup lang="ts">
import AppHeader from '~/components/AppHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import PainSection from '~/components/sections/PainSection.vue'
import PillarsSection from '~/components/sections/PillarsSection.vue'
import HowSection from '~/components/sections/HowSection.vue'
import WhoSection from '~/components/sections/WhoSection.vue'
import DemoSection from '~/components/sections/DemoSection.vue'
import TechProofSection from '~/components/sections/TechProofSection.vue'
import CtaBandSection from '~/components/sections/CtaBandSection.vue'
import FaqSection from '~/components/sections/FaqSection.vue'
import ContactSection from '~/components/sections/ContactSection.vue'

useSeoMeta({
  title: '億辰科技｜品牌人格 AI 客服聊天機器人代建服務',
  description: '不是換個開場白的通用機器人。我們從你既有的對話紀錄萃取講話方式，打造記得熟客、講得清權限邊界的品牌人格 AI 客服。先聊 30 分鐘，免費諮詢。',
})
</script>

<template>
  <div>
    <AppHeader />
    <main>
      <HeroSection />
      <PainSection />
      <PillarsSection />
      <HowSection />
      <WhoSection />
      <DemoSection />
      <TechProofSection />
      <CtaBandSection />
      <FaqSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
