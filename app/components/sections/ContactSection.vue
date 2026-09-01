<script setup lang="ts">
import { ref } from 'vue'
import { siteConfig } from '~/config/site'

const form = ref({ company: '', contact: '', need: '' })
const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')

// No submission backend has been decided yet (see handoff "Outstanding Decisions") —
// this simulates the network round trip so the states are wired for whatever target is chosen.
async function submit() {
  if (!form.value.contact.trim()) {
    status.value = 'error'
    return
  }
  status.value = 'loading'
  try {
    await new Promise((resolve) => setTimeout(resolve, 700))
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container contact-grid">
      <div class="card contact-form">
        <template v-if="status !== 'success'">
          <div class="contact-form-head">
            <h2 class="contact-title">先聊聊，不用先報價</h2>
            <p class="contact-sub">留下聯絡方式，我們會在一個工作日內回覆。</p>
          </div>

          <form @submit.prevent="submit">
            <div class="contact-fields-2">
              <label class="field">
                <span>公司／店名</span>
                <input v-model="form.company" type="text" class="input" placeholder="億辰小吃部">
              </label>
              <label class="field">
                <span>聯絡方式</span>
                <input v-model="form.contact" type="text" class="input" placeholder="電話或 LINE ID">
              </label>
            </div>
            <label class="field contact-field-full">
              <span>你最想解決的一件事</span>
              <input v-model="form.need" type="text" class="input" placeholder="例：晚上十一點還在回訊息">
            </label>

            <p v-if="status === 'error'" class="contact-error">請留下聯絡方式，我們才找得到你。</p>

            <div class="contact-actions">
              <button type="submit" class="btn btn-primary" :disabled="status === 'loading'">
                {{ status === 'loading' ? '送出中…' : '送出預約' }}
              </button>
              <a :href="siteConfig.lineUrl" class="btn btn-ghost">改用 LINE 聊</a>
            </div>
          </form>
        </template>

        <template v-else>
          <div class="contact-success">
            <h2 class="contact-title">收到了，謝謝你</h2>
            <p class="contact-sub">我們會在一個工作日內回覆。想更快聊到，也可以直接加 LINE。</p>
            <a :href="siteConfig.lineUrl" class="btn btn-primary">改用 LINE 聊</a>
          </div>
        </template>
      </div>

      <div class="contact-info">
        <p class="section-kicker">公司資訊</p>
        <ul class="contact-info-list">
          <li class="contact-info-name">億辰科技有限公司</li>
          <li>統一編號：{{ siteConfig.taxId }}</li>
          <li>登記地址：{{ siteConfig.address }}</li>
          <li>LINE 官方帳號：{{ siteConfig.lineId }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 36px;
  align-items: start;
}

.contact-form {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contact-form-head {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-title {
  font-family: var(--font-heading);
  font-weight: 500;
  font-size: 26px;
  line-height: 1.35;
}

.contact-sub {
  margin: 0;
  font-size: 15px;
  line-height: 1.75;
  color: var(--color-neutral-400);
}

.contact-form form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contact-fields-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.contact-field-full {
  width: 100%;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contact-actions .btn-primary {
  font-size: 15px;
  padding: 12px 20px;
}

.contact-error {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-neutral-300);
}

.contact-success {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contact-info-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-neutral-400);
}

.contact-info-name {
  font-weight: 500;
  color: var(--color-text);
}

@media (max-width: 767px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-fields-2 {
    grid-template-columns: 1fr;
  }
}
</style>
