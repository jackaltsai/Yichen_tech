<script setup lang="ts">
import ChatBubble from '~/components/ChatBubble.vue'

const steps = [
  { num: '①', title: '訪談萃取人格', desc: '60 分鐘訪談，並蒐集既有對話素材', tag: '你花 1 小時', origin: true },
  { num: '②', title: '建置人格骨架與知識庫', desc: '權限邊界同步定義清楚', tag: '我們做', origin: false },
  { num: '③', title: '上線至 LINE 官方帳號', desc: '你確認語氣之後才開通', tag: '你確認', origin: false },
  { num: '④', title: '持續優化與代管', desc: '月報、語氣微調、知識庫補充', tag: '我們做', origin: false },
]
</script>

<template>
  <section id="how" class="section">
    <div class="container how">
      <h2 class="section-title">你的素材，怎麼變成會講話的 AI</h2>
      <p class="section-lede">老闆只需要出席一次訪談，其餘由我們處理。</p>

      <div class="how-diagram">
        <div class="card how-diagram-card">
          <p class="how-diagram-title">你手上有的</p>
          <ul class="how-diagram-list">
            <li>LINE 既有對話紀錄</li>
            <li>菜單／療程說明</li>
            <li>最常被問的那幾題</li>
          </ul>
        </div>

        <span class="how-arrow" aria-hidden="true">→</span>

        <div class="card how-diagram-card how-diagram-card--accent elev-accent">
          <p class="how-diagram-title how-diagram-title--accent">我們建的</p>
          <div class="how-chips">
            <span class="how-chip">人格骨架</span>
            <span class="how-chip">長期記憶層</span>
            <span class="how-chip">權限邊界與轉真人規則</span>
          </div>
        </div>

        <span class="how-arrow" aria-hidden="true">→</span>

        <div class="card how-diagram-card">
          <p class="how-diagram-title">客人看到的</p>
          <ChatBubble role="ai" tone="accent">阿姨你好，還是老樣子少冰嗎？</ChatBubble>
        </div>
      </div>

      <div class="how-steps">
        <div v-for="(step, i) in steps" :key="step.num" class="how-step" :class="{ 'how-step--origin': i === 0 }">
          <span class="how-step-num">{{ step.num }}</span>
          <p class="how-step-title">{{ step.title }}</p>
          <p class="how-step-desc">{{ step.desc }}</p>
          <span class="tag tag-outline how-step-tag">{{ step.tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.how-diagram {
  display: grid;
  grid-template-columns: 1fr auto 1.1fr auto 1fr;
  gap: 18px;
  align-items: center;
}

.how-arrow {
  font-size: 20px;
  color: var(--color-neutral-600);
}

.how-diagram-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.how-diagram-title {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}

.how-diagram-title--accent {
  color: var(--color-accent-200);
}

.how-diagram-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--color-neutral-400);
}

.how-chips {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.how-chip {
  background: var(--color-accent-900);
  border-radius: var(--radius-md);
  padding: 10px 12px;
  font-size: 14px;
  color: var(--color-accent-200);
}

.how-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.how-step {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 2px solid var(--color-neutral-800);
}

.how-step--origin {
  border-top-color: var(--color-accent-700);
}

.how-step-num {
  font: 500 13px/1 var(--font-heading), monospace;
  color: var(--color-accent-400);
}

.how-step-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}

.how-step-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--color-neutral-400);
}

.how-step-tag {
  align-self: flex-start;
  margin-top: 4px;
}

@media (max-width: 767px) {
  .how-diagram {
    grid-template-columns: 1fr;
  }

  .how-arrow {
    transform: rotate(90deg);
    justify-self: center;
  }

  .how-steps {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
