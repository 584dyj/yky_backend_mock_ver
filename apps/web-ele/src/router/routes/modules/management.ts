import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'carbon:folder-details-reference',
      keepAlive: true,
      order: 2,
      title: $t('management.title'),
    },
    name: 'Management',
    path: '/management',
    children: [
      {
        meta: {
          title: $t('management.course.title'),
        },
        name: 'CourseManagement',
        path: '/management/course',
        component: () => import('#/views/management/course/index.vue'),
      },
      {
        meta: {
          title: $t('management.questionBank.title'),
        },
        name: 'QuestionBankManagement',
        path: '/management/question-bank',
        component: () => import('#/views/management/question-bank/index.vue'),
      },
      {
        meta: {
          title: $t('management.student.title'),
        },
        name: 'StudentManagement',
        path: '/management/student',
        component: () => import('#/views/management/student/index.vue'),
      },
      {
        meta: {
          title: $t('management.teacher.title'),
        },
        name: 'TeacherManagement',
        path: '/management/teacher',
        component: () => import('#/views/management/teacher/index.vue'),
      },
    ],
  },
];

export default routes;
