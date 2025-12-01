import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'carbon:operations-record',
      keepAlive: true,
      order: 5,
      title: $t('operations.title'),
    },
    name: 'Operations',
    path: '/operations',
    children: [
      {
        meta: {
          title: $t('operations.announcements.title'),
        },
        name: 'Announcements',
        path: '/operations/announcements',
        component: () => import('#/views/operations/announcements/index.vue'),
      },
      {
        meta: {
          title: $t('operations.userFeedback.title'),
        },
        name: 'UserFeedback',
        path: '/operations/user-feedback',
        component: () => import('#/views/operations/user-feedback/index.vue'),
      },
    ],
  },
];

export default routes;
