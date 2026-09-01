<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import ChatBubble from '~/components/ChatBubble.vue'
import { demoScenarios, type ChatMessage } from '~/data/demoScripts'
import { siteConfig } from '~/config/site'

const scenario = ref(demoScenarios[0].id)
const messages = ref<ChatMessage[]>([...demoScenarios[0].msgs])
const draft = ref('')
const typing = ref(false)
const threadEl = ref<HTMLElement | null>(null)

function currentScenario() {
  return demoScenarios.find((s) => s.id === scenario.value)!
}

function selectScenario(id: typeof scenario.value) {
  scenario.value = id
  const found = demoScenarios.find((s) => s.id === id)!
  messages.value = [...found.msgs]
  draft.value = ''
}

async function scrollToBottom() {
  await nextTick()
  if (threadEl.value) {
    threadEl.value.scrollTop = threadEl.value.scrollHeight
  }
}

async function send() {
  const text = draft.value.trim()
  if (!text) return
  messages.value.push({ role: 'me', text })
  draft.value = ''
  await scrollToBottom()

  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  typing.value = true
  await scrollToBottom()
  setTimeout(
    async () => {
      typing.value = false
      messages.value.push({ role: 'ai', text: currentScenario().reply })
      await scrollToBottom()
    },
    reduceMotion ? 0 : 450
  )
}

watch(messages, scrollToBottom, { deep: true })
</script>

<template>
  <section id="demo" class="section">
    <div class="container demo">
      <h2 class="section-title">選一個情境，直接跟它聊</h2>
      <p class="section-lede demo-lede">這個 demo 本身就是說明。它會記得你講過的話，也會在超出權限時停下來。</p>

      <div class="demo-tabs" role="tablist" aria-label="選擇情境">
        <button
          v-for="s in demoScenarios"
          :key="s.id"
          type="button"
          role="tab"
          class="btn"
          :class="scenario === s.id ? 'btn-primary' : 'btn-ghost'"
          :aria-selected="scenario === s.id"
          @click="selectScenario(s.id)"
        >
          {{ s.label }}
        </button>
      </div>

      <div class="demo-grid">
        <div class="card demo-chat">
          <div class="demo-chat-head">
            <span class="demo-dot" aria-hidden="true" />
            <span>{{ currentScenario().label }}</span>
          </div>

          <div ref="threadEl" class="demo-thread">
            <ChatBubble v-for="(m, i) in messages" :key="i" :role="m.role" :tone="m.role === 'ai' ? 'accent' : 'default'">
              {{ m.text }}
            </ChatBubble>
            <ChatBubble v-if="typing" role="ai" tone="accent">…</ChatBubble>
          </div>

          <form class="demo-input-row" @submit.prevent="send">
            <input v-model="draft" type="text" class="input" placeholder="輸入訊息…">
            <button type="submit" class="btn btn-primary">送出</button>
          </form>
          <p class="demo-disclaimer">這是示意對話，回覆內容為預設腳本。</p>
        </div>

        <aside class="card demo-explainer">
          <p class="section-kicker">它剛剛做了什麼</p>
          <ul class="demo-explainer-list">
            <li>記得你上一句提過的細節</li>
            <li>沒有承諾折扣或療程效果</li>
            <li>超出權限時主動轉真人</li>
          </ul>

          <div class="demo-line">
            <p class="demo-line-text">加成 LINE 好友，它才會開始真的記得你。</p>
            <a :href="siteConfig.lineUrl" class="btn btn-primary demo-line-btn">加 LINE 官方帳號</a>
            <div class="demo-qr" aria-hidden="true">QR code（待補帳號）</div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.demo-lede {
  max-width: 32em;
}

.demo-tabs {
  display: flex;
  gap: 10px;
}

.demo-tabs .btn {
  font-size: 14px;
}

.demo-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 20px;
  align-items: start;
}

.demo-chat {
  padding: 22px;
  min-height: 340px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.demo-chat-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-divider);
  font-size: 14px;
  color: var(--color-neutral-400);
}

.demo-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent);
  flex: none;
}

.demo-thread {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  max-height: 360px;
  overflow-y: auto;
}

.demo-input-row {
  display: flex;
  gap: 10px;
  align-items: center;
}

.demo-input-row .input {
  flex: 1;
  font-size: 14.5px;
}

.demo-input-row .btn {
  font-size: 14px;
}

.demo-disclaimer {
  margin: 0;
  font-size: 12px;
  color: var(--color-neutral-600);
}

.demo-explainer {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.demo-explainer-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--color-neutral-300);
}

.demo-line {
  padding-top: 16px;
  border-top: 1px solid var(--color-divider);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-line-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--color-neutral-400);
}

.demo-line-btn {
  text-align: center;
}

.demo-qr {
  align-self: center;
  width: 118px;
  height: 118px;
  border: 1px dashed var(--color-neutral-700);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--color-neutral-600);
  text-align: center;
  line-height: 1.5;
  padding: 8px;
}

@media (max-width: 767px) {
  .demo-grid {
    grid-template-columns: 1fr;
  }

  .demo-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 -20px;
    padding: 0 20px 4px;
  }

  .demo-tabs .btn {
    flex: none;
    white-space: nowrap;
  }
}
</style>
