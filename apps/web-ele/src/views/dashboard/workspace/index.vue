<script lang="ts" setup>
import type {
  WorkbenchProjectItem,
  WorkbenchQuickNavItem,
  WorkbenchTodoItem,
  WorkbenchTrendItem,
} from '@vben/common-ui';

import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from '@vben/locales';

import {
  AnalysisChartCard,
  WorkbenchHeader,
  WorkbenchProject,
  WorkbenchQuickNav,
  WorkbenchTodo,
  WorkbenchTrends,
} from '@vben/common-ui';
import { preferences } from '@vben/preferences';
import { useUserStore } from '@vben/stores';
import { openWindow } from '@vben/utils';

import AnalyticsVisitsSource from '../analytics/analytics-visits-source.vue';

const { t } = useI18n();
const userStore = useUserStore();

// 这是一个示例数据，实际项目中需要根据实际情况进行调整
// url 也可以是内部路由，在 navTo 方法中识别处理，进行内部跳转
// 例如：url: /dashboard/workspace
const projectItems = computed((): WorkbenchProjectItem[] => [
  {
    color: '',
    content: t('dashboard.workspace.project.item1.content'),
    date: '2021-04-01',
    group: t('dashboard.workspace.project.item1.group'),
    icon: 'carbon:logo-github',
    title: 'Github',
    url: 'https://github.com',
  },
  {
    color: '#3fb27f',
    content: t('dashboard.workspace.project.item2.content'),
    date: '2021-04-01',
    group: t('dashboard.workspace.project.item2.group'),
    icon: 'ion:logo-vue',
    title: 'Vue',
    url: 'https://vuejs.org',
  },
  {
    color: '#e18525',
    content: t('dashboard.workspace.project.item3.content'),
    date: '2021-04-01',
    group: t('dashboard.workspace.project.item3.group'),
    icon: 'ion:logo-html5',
    title: 'Html5',
    url: 'https://developer.mozilla.org/zh-CN/docs/Web/HTML',
  },
  {
    color: '#bf0c2c',
    content: t('dashboard.workspace.project.item4.content'),
    date: '2021-04-01',
    group: t('dashboard.workspace.project.item4.group'),
    icon: 'ion:logo-angular',
    title: 'Angular',
    url: 'https://angular.io',
  },
  {
    color: '#00d8ff',
    content: t('dashboard.workspace.project.item5.content'),
    date: '2021-04-01',
    group: t('dashboard.workspace.project.item5.group'),
    icon: 'bx:bxl-react',
    title: 'React',
    url: 'https://reactjs.org',
  },
  {
    color: '#EBD94E',
    content: t('dashboard.workspace.project.item6.content'),
    date: '2021-04-01',
    group: t('dashboard.workspace.project.item6.group'),
    icon: 'ion:logo-javascript',
    title: 'Js',
    url: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript',
  },
]);

// 同样，这里的 url 也可以使用以 http 开头的外部链接
const quickNavItems = computed((): WorkbenchQuickNavItem[] => [
  {
    color: '#1fdaca',
    icon: 'ion:home-outline',
    title: t('dashboard.workspace.quickNav.item1.title'),
    url: '/',
  },
  {
    color: '#bf0c2c',
    icon: 'ion:grid-outline',
    title: t('dashboard.workspace.quickNav.item2.title'),
    url: '/dashboard',
  },
  {
    color: '#e18525',
    icon: 'ion:layers-outline',
    title: t('dashboard.workspace.quickNav.item3.title'),
    url: '/demos/features/icons',
  },
  {
    color: '#3fb27f',
    icon: 'ion:settings-outline',
    title: t('dashboard.workspace.quickNav.item4.title'),
    url: '/demos/features/login-expired', // 这里的 URL 是示例，实际项目中需要根据实际情况进行调整
  },
  {
    color: '#4daf1bc9',
    icon: 'ion:key-outline',
    title: t('dashboard.workspace.quickNav.item5.title'),
    url: '/demos/access/page-control',
  },
  {
    color: '#00d8ff',
    icon: 'ion:bar-chart-outline',
    title: t('dashboard.workspace.quickNav.item6.title'),
    url: '/analytics',
  },
]);

const todoItems = computed((): WorkbenchTodoItem[] => [
  {
    completed: false,
    content: t('dashboard.workspace.todo.item1.content'),
    date: '2024-07-30 11:00:00',
    title: t('dashboard.workspace.todo.item1.title'),
  },
  {
    completed: true,
    content: t('dashboard.workspace.todo.item2.content'),
    date: '2024-07-30 11:00:00',
    title: t('dashboard.workspace.todo.item2.title'),
  },
  {
    completed: false,
    content: t('dashboard.workspace.todo.item3.content'),
    date: '2024-07-30 11:00:00',
    title: t('dashboard.workspace.todo.item3.title'),
  },
  {
    completed: false,
    content: t('dashboard.workspace.todo.item4.content'),
    date: '2024-07-30 11:00:00',
    title: t('dashboard.workspace.todo.item4.title'),
  },
  {
    completed: false,
    content: t('dashboard.workspace.todo.item5.content'),
    date: '2024-07-30 11:00:00',
    title: t('dashboard.workspace.todo.item5.title'),
  },
]);
const trendItems = computed((): WorkbenchTrendItem[] => [
  {
    avatar: 'svg:avatar-1',
    content: t('dashboard.workspace.trends.item1.content'),
    date: t('dashboard.workspace.trends.item1.date'),
    title: t('dashboard.workspace.trends.item1.title'),
  },
  {
    avatar: 'svg:avatar-2',
    content: t('dashboard.workspace.trends.item2.content'),
    date: t('dashboard.workspace.trends.item2.date'),
    title: t('dashboard.workspace.trends.item2.title'),
  },
  {
    avatar: 'svg:avatar-3',
    content: t('dashboard.workspace.trends.item3.content'),
    date: t('dashboard.workspace.trends.item3.date'),
    title: t('dashboard.workspace.trends.item3.title'),
  },
  {
    avatar: 'svg:avatar-4',
    content: t('dashboard.workspace.trends.item4.content'),
    date: t('dashboard.workspace.trends.item4.date'),
    title: t('dashboard.workspace.trends.item4.title'),
  },
  {
    avatar: 'svg:avatar-1',
    content: t('dashboard.workspace.trends.item5.content'),
    date: t('dashboard.workspace.trends.item5.date'),
    title: t('dashboard.workspace.trends.item5.title'),
  },
  {
    avatar: 'svg:avatar-2',
    content: t('dashboard.workspace.trends.item6.content'),
    date: t('dashboard.workspace.trends.item6.date'),
    title: t('dashboard.workspace.trends.item6.title'),
  },
  {
    avatar: 'svg:avatar-3',
    content: t('dashboard.workspace.trends.item7.content'),
    date: '1周前',
    title: t('dashboard.workspace.trends.item7.title'),
  },
  {
    avatar: 'svg:avatar-4',
    content: t('dashboard.workspace.trends.item8.content'),
    date: '2021-04-01 20:00',
    title: t('dashboard.workspace.trends.item8.title'),
  },
  {
    avatar: 'svg:avatar-4',
    content: t('dashboard.workspace.trends.item9.content'),
    date: '2021-03-01 20:00',
    title: t('dashboard.workspace.trends.item9.title'),
  },
]);

const router = useRouter();

// 这是一个示例方法，实际项目中需要根据实际情况进行调整
// This is a sample method, adjust according to the actual project requirements
function navTo(nav: WorkbenchProjectItem | WorkbenchQuickNavItem) {
  if (nav.url?.startsWith('http')) {
    openWindow(nav.url);
    return;
  }
  if (nav.url?.startsWith('/')) {
    router.push(nav.url).catch((error) => {
      console.error('Navigation failed:', error);
    });
  } else {
    console.warn(`Unknown URL for navigation item: ${nav.title} -> ${nav.url}`);
  }
}
</script>

<template>
  <div class="p-5">
    <WorkbenchHeader
      :avatar="userStore.userInfo?.avatar || preferences.app.defaultAvatar"
    >
      <template #title>
        {{ t('dashboard.workspace.header.greeting', { name: userStore.userInfo?.realName }) }}
      </template>
      <template #description> {{ t('dashboard.workspace.header.weather') }} </template>
    </WorkbenchHeader>

    <div class="mt-5 flex flex-col lg:flex-row">
      <div class="mr-4 w-full lg:w-3/5">
        <WorkbenchProject
          :items="projectItems"
          :title="t('dashboard.workspace.project.title')"
          @click="navTo"
        />
        <WorkbenchTrends
          :items="trendItems"
          class="mt-5"
          :title="t('dashboard.workspace.trends.title')"
        />
      </div>
      <div class="w-full lg:w-2/5">
        <WorkbenchQuickNav
          :items="quickNavItems"
          class="mt-5 lg:mt-0"
          :title="t('dashboard.workspace.quickNav.title')"
          @click="navTo"
        />
        <WorkbenchTodo
          :items="todoItems"
          class="mt-5"
          :title="t('dashboard.workspace.todo.title')"
        />
        <AnalysisChartCard
          class="mt-5"
          :title="t('dashboard.workspace.visitsSource.title')"
        >
          <AnalyticsVisitsSource />
        </AnalysisChartCard>
      </div>
    </div>
  </div>
</template>
