import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'carbon:machine-learning-model',
      keepAlive: true,
      order: 4,
      title: $t('ai-center.title'),
    },
    name: 'AiCenter',
    path: '/ai-center',
    children: [
      {
        meta: {
          title: $t('ai-center.questionReview.title'),
        },
        name: 'AiQuestionReview',
        path: '/ai-center/question-review',
        component: () => import('#/views/ai-center/question-review/index.vue'),
      },
      {
        meta: {
          title: $t('ai-center.studentDashboard.title'),
        },
        name: 'AiStudentDashboard',
        path: '/ai-center/student-dashboard',
        component: () => import('#/views/ai-center/student-dashboard/index.vue'),
      },
      {
        meta: {
          title: $t('ai-center.riskWarning.title'),
        },
        name: 'AiRiskWarning',
        path: '/ai-center/risk-warning',
        component: () => import('#/views/ai-center/risk-warning/index.vue'),
      },
      {
        meta: {
          title: $t('ai-center.syllabusAlignment.title'),
        },
        name: 'AiSyllabusAlignment',
        path: '/ai-center/syllabus-alignment',
        component: () => import('#/views/ai-center/syllabus-alignment/index.vue'),
      },
    ],
  },
];

export default routes;
