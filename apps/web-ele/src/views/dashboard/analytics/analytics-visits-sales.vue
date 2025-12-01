<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref, computed } from 'vue';
import { useI18n } from '@vben/locales';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

const { t } = useI18n();
const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const chartData = computed(() =>
  [
    { name: t('dashboard.analytics.sales.outsourcing'), value: 500 },
    { name: t('dashboard.analytics.sales.customization'), value: 310 },
    { name: t('dashboard.analytics.sales.support'), value: 274 },
    { name: t('dashboard.analytics.sales.remote'), value: 400 },
  ].sort((a, b) => {
    return a.value - b.value;
  }),
);

onMounted(() => {
  renderEcharts({
    series: [
      {
        animationDelay() {
          return Math.random() * 400;
        },
        animationEasing: 'exponentialInOut',
        animationType: 'scale',
        center: ['50%', '50%'],
        color: ['#5ab1ef', '#b6a2de', '#67e0e3', '#2ec7c9'],
        data: chartData.value,
        name: t('dashboard.analytics.sales.businessProportion'),
        radius: '80%',
        roseType: 'radius',
        type: 'pie',
      },
    ],

    tooltip: {
      trigger: 'item',
    },
  });
});
</script>

<template>
  <EchartsUI ref="chartRef" />
</template>
