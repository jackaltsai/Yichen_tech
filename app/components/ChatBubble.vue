<script setup lang="ts">
withDefaults(
  defineProps<{
    role: 'me' | 'ai'
    tone?: 'default' | 'fail' | 'accent' | 'mute'
    size?: 'md' | 'sm'
  }>(),
  { tone: 'default', size: 'md' }
)
</script>

<template>
  <p
    class="bubble"
    :class="[
      `bubble--${role}`,
      `bubble--${size}`,
      role === 'ai' ? `bubble--${tone}` : null,
    ]"
  >
    <slot />
  </p>
</template>

<style scoped>
.bubble {
  margin: 0;
  padding: 11px 14px;
  font-size: 14.5px;
  line-height: 1.6;
}

.bubble--me {
  align-self: flex-end;
  max-width: 78%;
  background: var(--color-neutral-800);
  color: var(--color-neutral-200);
  border-radius: 14px 14px 4px 14px;
}

.bubble--ai {
  align-self: flex-start;
  max-width: 84%;
  border-radius: 14px 14px 14px 4px;
}

.bubble--ai.bubble--default,
.bubble--ai.bubble--accent {
  background: var(--color-accent-900);
  color: var(--color-accent-200);
}

.bubble--ai.bubble--fail {
  background: var(--color-neutral-900);
  color: var(--color-neutral-500);
}

.bubble--ai.bubble--mute {
  background: var(--color-neutral-900);
  color: var(--color-neutral-600);
}

.bubble--sm {
  font-size: 13.5px;
  line-height: 1.55;
  padding: 9px 12px;
}

.bubble--sm.bubble--me {
  max-width: 88%;
  border-radius: 12px 12px 3px 12px;
}

.bubble--sm.bubble--ai {
  border-radius: 12px 12px 12px 3px;
}
</style>
