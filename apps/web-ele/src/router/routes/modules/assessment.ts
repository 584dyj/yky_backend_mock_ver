import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'carbon:task-approved',
      keepAlive: true,
      order: 3,
      title: $t('assessment.title'),
    },
    name: 'Assessment',
    path: '/assessment',
    children: [
      {
        meta: {
          title: $t('assessment.dailyPractice.title'),
        },
        name: 'DailyPractice',
        path: '/assessment/daily-practice',
        component: () => import('#/views/assessment/daily-practice/index.vue'),
      },
      {
        meta: {
          title: $t('assessment.examManagement.title'),
        },
        name: 'ExamManagement',
        path: '/assessment/exam-management',
        component: () => import('#/views/assessment/exam-management/index.vue'),
      },
      {
        meta: {
          title: $t('assessment.mockExamCenter.title'),
        },
        name: 'MockExamCenter',
        path: '/assessment/mock-exam-center',
        component: () => import('#/views/assessment/mock-exam-center/index.vue'),
      },
    ],
  },
];

export default routes;
