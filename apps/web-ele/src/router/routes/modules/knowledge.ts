import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'carbon:network-4',
      keepAlive: true,
      order: 1,
      title: $t('knowledge.title'),
    },
    name: 'Knowledge',
    path: '/knowledge',
    children: [
      {
        meta: {
          title: $t('knowledge.graph'),
        },
        name: 'TextbookKnowledgeGraph',
        path: '/knowledge/graph',
        component: () => import('#/views/knowledge/index.vue'),
      }
    ],
  },
];

export default routes;
