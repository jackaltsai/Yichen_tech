<script setup lang="ts">
import ChatBubble from '~/components/ChatBubble.vue'
</script>

<template>
  <section class="hero container">
    <p class="section-kicker section-kicker--accent">品牌人格 AI 客服聊天機器人 · 代建服務</p>

    <h1 class="hero-title">同一句問題，兩種回答。<br>差別就是我們在做的事。</h1>

    <p class="hero-lede">
      我們不幫你「選一個罐頭風格」。我們從你既有的對話紀錄萃取講話方式，讓 AI 記得熟客，並且清楚知道自己能答應到哪裡。
    </p>

    <div class="compare">
      <div class="card compare-card">
        <span class="tag tag-neutral">一般 AI 客服</span>
        <div class="compare-msgs">
          <ChatBubble role="me">請問可以晚一小時到嗎？</ChatBubble>
          <ChatBubble role="ai" tone="fail">感謝您的來信，我們將盡快為您處理。</ChatBubble>
        </div>
        <p class="compare-note compare-note--fail">語氣是選單選出來的，答案跟這家店沒關係。</p>
      </div>

      <div class="card compare-card compare-card--accent elev-accent">
        <span class="tag tag-accent">你的 AI</span>
        <div class="compare-msgs">
          <ChatBubble role="me">請問可以晚一小時到嗎？</ChatBubble>
          <ChatBubble role="ai" tone="accent">晚一小時可以，我先幫你記著。不過超過兩小時要老闆點頭，我直接幫你轉過去。</ChatBubble>
        </div>
        <p class="compare-note">有溫度，也講得出自己的權限在哪裡。</p>
      </div>
    </div>

    <div class="hero-cta">
      <a href="#demo" class="btn btn-primary hero-btn">先跟我們的 AI 聊聊</a>
      <a href="#contact" class="btn btn-ghost hero-btn">預約免費諮詢</a>
      <span class="hero-cta-note">30 分鐘，不合適會直說</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 84px 0 96px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.hero-title {
  font-family: var(--font-heading);
  font-weight: 500;
  font-size: clamp(38px, 4.6vw, 60px);
  line-height: 1.18;
  letter-spacing: -0.01em;
  max-width: 15em;
}

.hero-lede {
  font-size: 17.5px;
  line-height: 1.75;
  color: var(--color-neutral-400);
  max-width: 34em;
}

.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 12px;
}

.compare-card {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.compare-card--accent {
  --bubble-max: 90%;
}

.compare-msgs {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.compare-msgs :deep(.bubble--me) {
  max-width: 80%;
}

.compare-card--accent .compare-msgs :deep(.bubble--ai) {
  max-width: 90%;
}

.compare-note {
  font-size: 13px;
  line-height: 1.6;
  color: var(--color-neutral-600);
  margin: 0;
}

.compare-note:not(.compare-note--fail) {
  color: var(--color-neutral-400);
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 8px;
}

.hero-btn {
  font-size: 15px;
  padding: 13px 20px;
}

.hero-cta-note {
  font-size: 13px;
  color: var(--color-neutral-600);
}

@media (max-width: 767px) {
  .hero {
    padding: 56px 0 64px;
  }

  .hero-title {
    font-size: 30px;
  }

  .compare {
    grid-template-columns: 1fr;
  }
}
</style>
