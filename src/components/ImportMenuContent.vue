<template>
  <div ref="menuRef" :class="{ 'import-menu-mobile': !desktop }">
    <p v-if="!desktop || canPickFolder" class="md-mobile-sheet-label">{{ t('导入作品') }}</p>
    <div class="import-menu-actions" :class="{ 'has-folder': canPickFolder }">
      <div v-if="!desktop" class="md-mobile-sheet-card import-menu-files">
        <button type="button" class="import-menu-action" @click="runPrimaryAction">
          <span class="md-mobile-sheet-icon"><MdIcon name="upload_file" /></span>
          <span class="md-mobile-sheet-copy"><b>{{ t('导入文件') }}</b></span>
        </button>
      </div>
      <div v-if="canPickFolder" class="md-mobile-sheet-card">
        <button type="button" :class="desktop ? 'md-mobile-sheet-row island-menu-item' : 'import-menu-action'" @click="$emit('pick-folder')">
          <span class="md-mobile-sheet-icon"><MdIcon name="folder_open" /></span>
          <span class="md-mobile-sheet-copy"><b>{{ t('导入文件夹') }}</b><small>{{ t('图片目录会合并为一本漫画') }}</small></span>
          <MdIcon v-if="desktop" name="chevron_right" :size="20" />
        </button>
      </div>
    </div>
    <p v-if="isAndroid && canPickFolder" class="md-mobile-sheet-hint px-3">{{ t('选择要导入的文件夹，里面的子文件夹也会一起扫描。按钮灰色时，可以进入下一级再选择。') }}</p>
    <div class="md-mobile-sheet-card">
      <button type="button" class="md-mobile-sheet-row" :class="{ 'island-menu-item': desktop }" @click="$emit('create-collection')">
        <span class="md-mobile-sheet-icon"><MdIcon name="create_new_folder" /></span>
        <span class="md-mobile-sheet-copy"><b>{{ t('新建书库') }}</b></span>
        <MdIcon name="chevron_right" :size="desktop ? 20 : 24" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, shallowRef } from 'vue';
import { canPickFolder, isAndroid } from '../services/platform.ts';
import MdIcon from './MdIcon.vue';
import { useI18n } from '../composables/useI18n.ts';

const { t } = useI18n();

defineProps({ desktop: { type: Boolean, default: false } });
const emit = defineEmits(['create-collection', 'pick-files', 'pick-folder']);
const menuRef = shallowRef<HTMLElement | null>(null);
const primaryAction = computed(() => ({
  label: t('选择文件'),
  icon: 'upload_file',
  variant: 'primary',
  disabled: false
}));

function runPrimaryAction() {
  emit('pick-files');
}

function focusInitial() {
  const target = menuRef.value?.querySelector<HTMLElement>('button:not(:disabled)');
  target?.focus({ preventScroll: true });
  return !!target;
}

defineExpose({ primaryAction, runPrimaryAction, focusInitial });
</script>

<style scoped>
.import-menu-mobile .import-menu-actions {
  display: grid;
  gap: 12px;
  margin-bottom: 18px;
}

.import-menu-mobile .import-menu-actions.has-folder {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.import-menu-mobile .import-menu-actions > .md-mobile-sheet-card {
  min-width: 0;
  margin-bottom: 0;
}

.import-menu-mobile .import-menu-files {
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
}

.import-menu-files .md-mobile-sheet-icon {
  background: color-mix(in oklab, var(--md-on-primary-container) 8%, transparent);
  color: inherit;
}

.import-menu-action {
  display: flex;
  width: 100%;
  min-height: 140px;
  height: 100%;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 18px 16px;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
}

.import-menu-action:active {
  background: color-mix(in oklab, var(--md-on-surface) 6%, transparent);
}

.import-menu-action:focus-visible {
  outline: 2px solid var(--md-primary);
  outline-offset: -3px;
}
</style>
