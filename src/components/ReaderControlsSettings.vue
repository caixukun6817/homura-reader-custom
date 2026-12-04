<template>
  <section class="reader-controls-settings" :class="{ 'is-in-reader': props.inReader }" :aria-label="t('阅读操作')">
    <h3 class="controls-group-label">{{ t('轻点区域') }}</h3>
    <section class="reader-controls-card">
      <div class="controls-zone-diagram" aria-hidden="true">
        <div v-for="zone in zones" :key="zone.key" class="controls-zone" :class="{ 'is-active': controls[zone.key] !== 'none' }">
          <span>{{ t(zone.label) }}</span>
          <small>{{ zone.width }}</small>
        </div>
      </div>
      <div class="controls-select-list">
        <SettingsSelectRow
          :label="t('左侧 30%')"
          :model-value="controls.tapLeft"
          :options="actionOptions"
          @update:model-value="value => setControl('tapLeft', value)"
        />
        <SettingsSelectRow
          :label="t('中间 40%')"
          :model-value="controls.tapCenter"
          :options="actionOptions"
          @update:model-value="value => setControl('tapCenter', value)"
        />
        <SettingsSelectRow
          :label="t('右侧 30%')"
          :model-value="controls.tapRight"
          :options="actionOptions"
          @update:model-value="value => setControl('tapRight', value)"
        />
      </div>
      <p class="controls-hint">{{ t('双击已分配动作时，单击会稍等以区分双击。') }}</p>
    </section>

    <h3 class="controls-group-label">{{ t('双击') }}</h3>
    <section class="reader-controls-card controls-double-tap">
      <SettingsSelectRow
        :label="t('双击动作')"
        :model-value="controls.doubleTap"
        :options="doubleTapOptions"
        @update:model-value="value => setControl('doubleTap', value)"
      />
    </section>

    <h3 class="controls-group-label">{{ t('翻页手势') }}</h3>
    <section class="reader-controls-card controls-switches">
      <MdSwitch
        :model-value="controls.swipeTurnPage"
        :title="t('滑动翻页')"
        @update:model-value="value => setControl('swipeTurnPage', value)"
      >{{ t('滑动翻页') }}</MdSwitch>
    </section>

    <template v-if="!isManga && isAndroid">
      <h3 class="controls-group-label">{{ t('图片预览') }}</h3>
      <section class="reader-controls-card controls-switches">
        <MdSwitch
          :model-value="controls.tapIllustrationPreview"
          :title="t('单击插图预览')"
          @update:model-value="value => setControl('tapIllustrationPreview', value)"
        >{{ t('单击插图预览') }}</MdSwitch>
      </section>
    </template>

    <template v-if="isAndroid">
      <h3 class="controls-group-label">{{ t('图片预览手势') }}</h3>
      <section class="reader-controls-card controls-switches">
        <MdSwitch
          :model-value="controls.pinchZoom"
          :title="t('双指缩放')"
          @update:model-value="value => setControl('pinchZoom', value)"
        >{{ t('双指缩放') }}</MdSwitch>
        <MdSwitch
          :model-value="controls.previewDoubleTapZoom"
          :title="t('双击放大')"
          @update:model-value="value => setControl('previewDoubleTapZoom', value)"
        >{{ t('双击放大') }}</MdSwitch>
        <MdSwitch
          :model-value="controls.swipeDownClose"
          :title="t('下滑关闭')"
          @update:model-value="value => setControl('swipeDownClose', value)"
        >{{ t('下滑关闭') }}</MdSwitch>
        <MdSwitch
          :model-value="controls.pinchClose"
          :disabled="!controls.pinchZoom"
          :title="t('捏合关闭')"
          @update:model-value="value => setControl('pinchClose', value)"
        >{{ t('捏合关闭') }}</MdSwitch>
      </section>
    </template>

    <section class="reader-controls-reset">
      <button type="button" class="md-text-button" @click="resetControls">{{ t('恢复默认') }}</button>
    </section>
  </section>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { isAndroid } from '../services/platform.ts';
import type { ReaderControlAction, ReaderControls } from '../services/readerControls.ts';
import { useSettingsStore } from '../stores/settings.ts';
import { useI18n } from '../composables/useI18n.ts';
import MdSwitch from './MdSwitch.vue';
import SettingsSelectRow from './SettingsSelectRow.vue';

const props = defineProps({
  bookType: { type: String as PropType<'novel' | 'manga'>, required: true },
  inReader: { type: Boolean, default: false }
});

const { t } = useI18n();
const settings = useSettingsStore();
const isManga = computed(() => props.bookType === 'manga');
const controls = computed<ReaderControls>(() => settings.getReaderControls(props.bookType));

const actions: { value: ReaderControlAction; label: string }[] = [
  { value: 'auto', label: '自动（默认）' },
  { value: 'previous', label: '上一页' },
  { value: 'next', label: '下一页' },
  { value: 'toolbar', label: '显示或隐藏工具栏' },
  { value: 'toc', label: '打开目录' },
  { value: 'settings', label: '打开阅读设置' },
  { value: 'preview', label: '图片预览' },
  { value: 'none', label: '无操作' }
];

const actionOptions = computed(() => actions.filter(action => isAndroid || action.value !== 'preview'));
const doubleTapOptions = computed(() => actionOptions.value.filter(action => action.value !== 'auto'));
const zones: { key: 'tapLeft' | 'tapCenter' | 'tapRight'; label: string; width: string }[] = [
  { key: 'tapLeft', label: '左侧', width: '30%' },
  { key: 'tapCenter', label: '中间', width: '40%' },
  { key: 'tapRight', label: '右侧', width: '30%' }
];

function setControl(key: keyof ReaderControls, value: unknown) {
  settings.setReaderControl(props.bookType, key, value);
}

function resetControls() {
  settings.resetReaderControls(props.bookType);
}
</script>

<style scoped>
.reader-controls-settings {
  min-width: 0;
  color: var(--md-on-surface);
}

.controls-group-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 22px 14px 10px;
  color: var(--md-on-surface-variant);
  font-size: 12px;
  font-weight: 600;
}

.controls-group-label:first-child { margin-top: 2px; }

.reader-controls-card {
  margin-bottom: 18px;
  overflow: hidden;
  border-radius: 26px;
  background: var(--md-surface);
}

.controls-zone-diagram {
  display: grid;
  grid-template-columns: 3fr 4fr 3fr;
  gap: 4px;
  margin: 18px 18px 8px;
  padding: 4px;
  border-radius: 16px;
  background: var(--md-surface-high);
}

.controls-zone {
  display: flex;
  min-height: 58px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  border-radius: 12px;
  color: var(--md-on-surface-variant);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}

.controls-zone small {
  color: var(--md-on-surface-variant);
  font-size: 10px;
  font-weight: 500;
}

.controls-zone.is-active {
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.controls-zone.is-active small { color: var(--md-on-secondary-container); }

.controls-select-list :deep(.settings-select-row) { padding-inline: 18px; gap: 8px; }
.controls-select-list :deep(.settings-select-label) { font-size: 13px; }
.controls-select-list :deep(.settings-select-control) { font-size: 12px; }
.controls-select-list :deep(.settings-select-row + .settings-select-row)::before {
  position: absolute;
  top: 0;
  right: 18px;
  left: 18px;
  height: 1px;
  background: color-mix(in oklab, var(--md-outline-variant) 55%, transparent);
  content: '';
}

.controls-hint {
  margin: 0;
  padding: 2px 18px 18px;
  color: var(--md-on-surface-variant);
  font-size: 11px;
  line-height: 1.7;
}

.controls-double-tap :deep(.settings-select-row) { padding-inline: 18px; }
.controls-switches { padding: 8px 18px; }
.controls-switches :deep(.md-switch-row + .md-switch-row) {
  border-top: 1px solid color-mix(in oklab, var(--md-outline-variant) 55%, transparent);
}

.reader-controls-reset {
  display: flex;
  justify-content: flex-end;
  margin: 0 6px 8px;
}

.reader-controls-reset .md-text-button { color: var(--md-on-surface-variant); }

@media (max-width: 430px) {
  .controls-zone { font-size: 10px; }
  .controls-zone small { font-size: 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .controls-zone { transition: none; }
}
</style>
