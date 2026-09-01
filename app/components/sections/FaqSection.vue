<script setup lang="ts">
import { ref } from 'vue'

const faqs = [
  { q: '客人的對話資料會不會外洩？', a: '對話資料只用於你自己的機器人，不會拿去訓練共用模型。資料保存範圍與刪除方式會在合作前一起確認。' },
  { q: '我們沒空打字整理 FAQ 怎麼辦？', a: '你不用整理。我們從既有的 LINE 對話紀錄與一次訪談整理出知識庫草稿，你只要看過、改錯的地方。' },
  { q: '它會不會亂承諾做不到的事？', a: '上線前我們會跟你一起把「能通融到什麼程度、什麼情況一定轉真人」寫清楚，這是建置流程的固定一步，不是上線後才補。' },
  { q: '需要多久可以上線？', a: '視素材完整度而定。訪談完成、素材齊備後進入建置，你確認語氣後即可接上 LINE 官方帳號。確切時程在諮詢時一起估。' },
  { q: '上線之後誰負責維護？', a: '我們代管。定期回報實際對話狀況、補充知識庫、微調語氣與權限規則，不是交件就結束。' },
]

const activeFaq = ref(0)

function toggle(i: number) {
  activeFaq.value = activeFaq.value === i + 1 ? 0 : i + 1
}
</script>

<template>
  <section id="faq" class="section faq-section">
    <div class="container faq">
      <h2 class="section-title">常見問題</h2>

      <div class="faq-list">
        <div
          v-for="(item, i) in faqs"
          :key="item.q"
          class="faq-item"
          :class="{ 'faq-item--last': i === faqs.length - 1 }"
        >
          <button
            type="button"
            class="faq-header"
            :aria-expanded="activeFaq === i + 1"
            :aria-controls="`faq-body-${i}`"
            @click="toggle(i)"
          >
            <span>{{ item.q }}</span>
            <span aria-hidden="true">{{ activeFaq === i + 1 ? '−' : '+' }}</span>
          </button>
          <div
            :id="`faq-body-${i}`"
            class="faq-panel"
            role="region"
            :class="{ 'faq-panel--open': activeFaq === i + 1 }"
          >
            <div class="faq-panel-inner">
              <p class="faq-body">{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-section {
  border-top: none;
}

.faq {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  max-width: 52em;
}

.faq-item {
  border-top: 1px solid var(--color-divider);
}

.faq-item--last {
  border-bottom: 1px solid var(--color-divider);
}

.faq-header {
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
  padding: 20px 0;
  font-size: 17px;
  cursor: pointer;
  transition: color 150ms ease-out;
}

.faq-header:hover {
  color: var(--color-accent-300);
}

.faq-header span:last-child {
  color: var(--color-neutral-500);
  flex: none;
}

.faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 200ms ease-out, opacity 200ms ease-out;
}

.faq-panel--open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.faq-panel-inner {
  overflow: hidden;
}

.faq-body {
  margin: 0;
  padding: 0 0 22px;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--color-neutral-400);
  max-width: 44em;
}
</style>
