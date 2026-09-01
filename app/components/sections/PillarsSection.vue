<script setup lang="ts">
import { ref } from 'vue'

type Pillar = {
  id: 1 | 2 | 3
  title: string
  body: string
  quote: string
}

const pillars: Pillar[] = [
  {
    id: 1,
    title: '人格萃取，不是風格選擇',
    body: '不是讓你選「活潑或專業」，而是真的從老闆與品牌既有的對話紀錄、講話習慣、口頭禪去萃取，做出真正「像這家店在講話」的 AI，而不是換皮膚的通用機器人。',
    quote: '「阿姨你好，還是老樣子少冰嗎？」——這句話裡的每個字，都來自你自己的對話紀錄。',
  },
  {
    id: 2,
    title: '長期記憶，客人會被記得',
    body: '一般客服機器人每次對話都從零開始。我們的 AI 記得熟客提過的細節、偏好、上次問過的問題，讓對話有累積感，而不是每次都在自我介紹。',
    quote: '「上次你提到會過敏，這次還是幫你避開嗎？」',
  },
  {
    id: 3,
    title: '語氣與權限對齊，溫度不虛假',
    body: 'AI 講話有溫度，但不會做出超過實際權限的承諾。我們會明確設計「能通融到什麼程度、什麼情況一定轉真人」，避免「語氣滿分、權限零分」造成的信任落差。這是系統設計的一部分，不是上線後才發現的問題。',
    quote: '折扣我不能直接答應，我把你的需求記下來、請老闆回你。',
  },
]

const activePillar = ref<0 | 1 | 2 | 3>(1)

function toggle(id: 1 | 2 | 3) {
  activePillar.value = activePillar.value === id ? 0 : id
}
</script>

<template>
  <section id="pillars" class="section">
    <div class="container pillars">
      <h2 class="section-title">三大支柱</h2>

      <div class="pillars-grid">
        <div class="accordion">
          <div v-for="pillar in pillars" :key="pillar.id" class="card accordion-item">
            <button
              type="button"
              class="accordion-header"
              :aria-expanded="activePillar === pillar.id"
              :aria-controls="`pillar-body-${pillar.id}`"
              @click="toggle(pillar.id)"
            >
              <span class="accordion-heading">
                <span class="accordion-index">0{{ pillar.id }}</span>
                <span class="accordion-title">{{ pillar.title }}</span>
              </span>
              <span class="accordion-icon" aria-hidden="true">{{ activePillar === pillar.id ? '−' : '+' }}</span>
            </button>
            <div
              :id="`pillar-body-${pillar.id}`"
              class="accordion-panel"
              role="region"
              :aria-labelledby="`pillar-header-${pillar.id}`"
              :class="{ 'accordion-panel--open': activePillar === pillar.id }"
            >
              <div class="accordion-panel-inner">
                <div class="accordion-body">
                  <p class="accordion-text">{{ pillar.body }}</p>
                  <blockquote class="accordion-quote">{{ pillar.quote }}</blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="card explainer">
          <p class="section-kicker">三件事的關係</p>
          <ul class="explainer-list">
            <li><span class="explainer-index">01</span><span>決定它「像誰」</span></li>
            <li><span class="explainer-index">02</span><span>決定它「記得誰」</span></li>
            <li><span class="explainer-index">03</span><span>決定它「能答應什麼」</span></li>
          </ul>
          <p class="explainer-footer">市面上多數服務只做第一項的表層——換一個開場白。三件事一起做，客人才會相信螢幕另一端有人在負責。</p>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pillars {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.pillars-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: start;
}

.accordion {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.accordion-item {
  padding: 0;
  overflow: hidden;
}

.accordion-header {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  background: none;
  border: 0;
  color: var(--color-text);
  font-family: inherit;
  text-align: left;
  padding: 20px 22px;
  cursor: pointer;
  transition: background-color 150ms ease-out;
}

.accordion-header:hover {
  background: var(--color-neutral-900);
}

.accordion-heading {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.accordion-index {
  font: 500 13px/1 var(--font-heading), monospace;
  color: var(--color-accent-400);
  flex: none;
}

.accordion-title {
  font-size: 19px;
  font-weight: 500;
}

.accordion-icon {
  font-size: 18px;
  color: var(--color-neutral-500);
  flex: none;
}

.accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 200ms ease-out, opacity 200ms ease-out;
}

.accordion-panel--open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.accordion-panel-inner {
  overflow: hidden;
}

.accordion-body {
  padding: 0 22px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.accordion-text {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--color-neutral-300);
}

.accordion-quote {
  margin: 0;
  border-left: 2px solid var(--color-accent-600);
  padding-left: 14px;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--color-neutral-400);
  font-style: normal;
}

.explainer {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.explainer-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.explainer-list li {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--color-neutral-300);
}

.explainer-index {
  font: 500 12px/1.6 var(--font-heading), monospace;
  color: var(--color-accent-400);
  flex: none;
}

.explainer-footer {
  margin: 0;
  padding-top: 14px;
  border-top: 1px solid var(--color-divider);
  font-size: 14px;
  line-height: 1.75;
  color: var(--color-neutral-500);
}

@media (max-width: 767px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }
}
</style>
