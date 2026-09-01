<template>
  <section class="cta-band">
    <div class="cta-band-inner">
      <div class="cta-band-copy">
        <h2 class="cta-band-title">每一家店講話的方式都不一樣，報價也是</h2>
        <p class="cta-band-text">先聊 30 分鐘。我們會告訴你適合的做法、大概的時程與範圍。不合適也會直說。</p>
      </div>
      <a href="#contact" class="btn btn-primary cta-band-btn">預約免費諮詢</a>
    </div>
  </section>
</template>

<style scoped>
.cta-band {
  background: var(--color-section);
  background-image: radial-gradient(120% 140% at 12% 0%, var(--color-section-glow) 0%, transparent 62%);
  border-top: 1px solid var(--color-divider);
}

.cta-band-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 64px 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.cta-band-copy {
  max-width: 34em;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cta-band-title {
  font-family: var(--font-heading);
  font-weight: 500;
  font-size: clamp(24px, 2.6vw, 32px);
  line-height: 1.35;
}

.cta-band-text {
  margin: 0;
  font-size: 16px;
  line-height: 1.75;
  color: var(--color-accent-200);
}

.cta-band-btn {
  font-size: 15px;
  padding: 14px 22px;
  border-color: var(--color-accent-300);
  color: var(--color-accent-100);
}

@media (max-width: 767px) {
  .cta-band-inner {
    padding: 48px 20px;
    flex-direction: column;
    align-items: stretch;
  }

  .cta-band-btn {
    width: 100%;
    text-align: center;
  }
}
</style>
