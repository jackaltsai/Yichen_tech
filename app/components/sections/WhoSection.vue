<script setup lang="ts">
const audiences = [
  {
    tag: '傳統店家',
    title: '老闆自己在回 LINE，晚上十一點還在回',
    points: [
      '沒空整理 FAQ——我們從你的對話紀錄替你整理',
      '不綁長約，先做一版看效果',
      '客人會覺得是老闆本人在回訊息',
    ],
    cta: '聊聊店家的做法',
  },
  {
    tag: '診所 · 醫美',
    title: '要專業親切，也不能逾越法規紅線',
    points: [
      '療程話術界線寫進系統，不亂保證效果',
      '高客單價需要長期關係經營',
      '諮詢紀錄可延續，回訪不必從頭問',
    ],
    cta: '聊聊診所的做法',
  },
]
</script>

<template>
  <section id="who" class="section">
    <div class="container who">
      <h2 class="section-title">適用對象</h2>

      <div class="who-grid">
        <div v-for="a in audiences" :key="a.tag" class="card who-card">
          <span class="tag tag-neutral">{{ a.tag }}</span>
          <h3 class="who-title">{{ a.title }}</h3>
          <ul class="who-list">
            <li v-for="p in a.points" :key="p">{{ p }}</li>
          </ul>
          <a href="#contact" class="btn btn-ghost who-cta">{{ a.cta }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.who {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.who-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.who-card {
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.who-card > .tag {
  align-self: flex-start;
}

.who-title {
  margin: 0;
  font-size: 21px;
  font-weight: 500;
  line-height: 1.4;
}

.who-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-neutral-300);
}

.who-cta {
  align-self: flex-start;
  margin-top: 4px;
}

@media (max-width: 767px) {
  .who-grid {
    grid-template-columns: 1fr;
  }
}
</style>
