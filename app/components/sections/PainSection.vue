<script setup lang="ts">
import ChatBubble from '~/components/ChatBubble.vue'

const cards = [
  { user: '你們有停車位嗎', ai: '您好，感謝詢問。', tag: '答非所問', muted: false },
  { user: '我上次那件', ai: '請問您是第一次來嗎？', tag: '記不住熟客', muted: false },
  { user: '可以免費補做嗎', ai: '當然可以！', tag: '超出權限', muted: false },
  { user: '在嗎', ai: '（已讀不回）', tag: '上線後沒人維護', muted: true },
]
</script>

<template>
  <section id="pain" class="section">
    <div class="container pain">
      <h2 class="section-title">這四種對話，客人都記得</h2>
      <p class="section-lede">問題不在模型不夠聰明，在沒有人替它設計該怎麼講話。</p>

      <div class="pain-grid">
        <div v-for="card in cards" :key="card.tag" class="card pain-card">
          <ChatBubble role="me" size="sm">{{ card.user }}</ChatBubble>
          <ChatBubble role="ai" size="sm" :tone="card.muted ? 'mute' : 'fail'">{{ card.ai }}</ChatBubble>
          <p class="pain-tag">{{ card.tag }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pain {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.pain-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.pain-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pain-tag {
  margin: 0;
  margin-top: auto;
  padding-top: 6px;
  border-top: 1px solid var(--color-divider);
  font-size: 12.5px;
  color: var(--color-neutral-400);
}

@media (max-width: 1023px) and (min-width: 768px) {
  .pain-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .pain-grid {
    display: flex;
    gap: 14px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin: 0 -20px;
    padding: 0 20px 4px;
  }

  .pain-card {
    flex: 0 0 58%;
    scroll-snap-align: start;
  }
}
</style>
