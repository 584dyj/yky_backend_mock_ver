<script lang="ts" setup>
import type { AnalysisOverviewItem } from '@vben/common-ui';
import type { TabOption } from '@vben/types';

import { computed } from 'vue';
import { useI18n } from '@vben/locales';

import {
  AnalysisChartCard,
  AnalysisChartsTabs,
  AnalysisOverview,
} from '@vben/common-ui';
import {
  SvgBellIcon,
  SvgCakeIcon,
  SvgCardIcon,
  SvgDownloadIcon,
} from '@vben/icons';

import AnalyticsTrends from './analytics-trends.vue';
import AnalyticsVisitsData from './analytics-visits-data.vue';
import AnalyticsVisitsSales from './analytics-visits-sales.vue';
import AnalyticsVisitsSource from './analytics-visits-source.vue';
import AnalyticsVisits from './analytics-visits.vue';

const { t } = useI18n();

const overviewItems = computed((): AnalysisOverviewItem[] => [
  {
    icon: SvgCardIcon,
    title: t('dashboard.analytics.userCount'),
    totalTitle: t('dashboard.analytics.totalUserCount'),
    totalValue: 8219,
    value: 432,
  },
  {
    icon: SvgCakeIcon,
    title: t('dashboard.analytics.visits'),
    totalTitle: t('dashboard.analytics.totalVisits'),
    totalValue: 185,
    value: 169,
  },
  {
    icon: SvgDownloadIcon,
    title: t('dashboard.analytics.downloads'),
    totalTitle: t('dashboard.analytics.totalDownloads'),
    totalValue: 52,
    value: 2,
  },
  {
    icon: SvgBellIcon,
    title: t('dashboard.analytics.usage'),
    totalTitle: t('dashboard.analytics.totalUsage'),
    totalValue: 517,
    value: 114,
  },
]);

const chartTabs = computed((): TabOption[] => [
  {
    label: t('dashboard.analytics.trafficTrend'),
    value: 'trends',
  },
  {
    label: t('dashboard.analytics.monthlyVisits'),
    value: 'visits',
  },
]);
</script>

<template>
  <div class="p-5">
    <AnalysisOverview :items="overviewItems" />
    <AnalysisChartsTabs :tabs="chartTabs" class="mt-5">
      <template #trends>
        <AnalyticsTrends />
      </template>
      <template #visits>
        <AnalyticsVisits />
      </template>
    </AnalysisChartsTabs>

    <!-- <div class="mt-5 w-full md:flex">
      <AnalysisChartCard
        class="mt-5 md:mr-4 md:mt-0 md:w-1/3"
        :title="t('dashboard.analytics.visitsCount')"
      >
        <AnalyticsVisitsData />
      </AnalysisChartCard>
      <AnalysisChartCard
        class="mt-5 md:mr-4 md:mt-0 md:w-1/3"
        :title="t('dashboard.analytics.visitsSource')"
      >
        <AnalyticsVisitsSource />
      </AnalysisChartCard>
      <AnalysisChartCard
        class="mt-5 md:mt-0 md:w-1/3"
        :title="t('dashboard.analytics.visitsSource')"
      >
        <AnalyticsVisitsSales />
      </AnalysisChartCard>
    </div> -->

  </div>
</template>
