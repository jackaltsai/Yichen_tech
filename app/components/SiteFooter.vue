<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <span>© {{ year }} 億辰科技有限公司</span>
      <span>品牌人格 AI 客服聊天機器人代建服務</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 28px 0 44px;
  border-top: 1px solid var(--color-divider);
  font-size: 13px;
  color: var(--color-neutral-600);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
}
</style>
