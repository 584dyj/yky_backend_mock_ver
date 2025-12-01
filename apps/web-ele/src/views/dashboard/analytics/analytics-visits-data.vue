<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref, computed } from 'vue';
import { useI18n } from '@vben/locales';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

const { t } = useI18n();
const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const legendData = computed(() => [
  t('dashboard.analytics.data.visits'),
  t('dashboard.analytics.data.trend'),
]);

const indicatorData = computed(() => [
  { name: t('dashboard.analytics.data.web') },
  { name: t('dashboard.analytics.data.mobile') },
  { name: t('dashboard.analytics.data.ipad') },
  { name: t('dashboard.analytics.data.client') },
  { name: t('dashboard.analytics.data.thirdParty') },
  { name: t('dashboard.analytics.data.other') },
]);

const seriesData = computed(() => [
  {
    itemStyle: {
      color: '#b6a2de',
    },
    name: t('dashboard.analytics.data.visits'),
    value: [90, 50, 86, 40, 50, 20],
  },
  {
    itemStyle: {
      color: '#5ab1ef',
    },
    name: t('dashboard.analytics.data.trend'),
    value: [70, 75, 70, 76, 20, 85],
  },
]);

onMounted(() => {
  renderEcharts({
    legend: {
      bottom: 0,
      data: legendData.value,
    },
    radar: {
      indicator: indicatorData.value,
      radius: '60%',
      splitNumber: 8,
    },
    series: [
      {
        areaStyle: {
          opacity: 1,
          shadowBlur: 0,
          shadowColor: 'rgba(0,0,0,.2)',
          shadowOffsetX: 0,
          shadowOffsetY: 10,
        },
        data: seriesData.value,
        itemStyle: {
          // borderColor: '#fff',
          borderRadius: 10,
          borderWidth: 2,
        },
        symbolSize: 0,
        type: 'radar',
      },
    ],
    tooltip: {},
  });
});
</script>

<template>
  <EchartsUI ref="chartRef" />
</template>
