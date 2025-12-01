<template>
  <div class="p-4 announcements-center">
    <div class="bg-white p-4 rounded">
      <div class="flex justify-start mb-4">
        <ElButton type="primary" :icon="Plus" @click="newAnnouncement">{{
          t('operations.announcements.new')
        }}</ElButton>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="title" :label="t('common.title')" />
        <ElTableColumn
          prop="publisher"
          :label="t('operations.announcements.publisher')"
          width="120"
        />
        <ElTableColumn prop="scope" :label="t('operations.announcements.scope')" width="150" />
        <ElTableColumn prop="status" :label="t('common.status')" width="120" align="center">
          <template #default="{ row }">
            <ElTag :type="getStatusType(row.status)">{{
              t('operations.announcements.status.' + row.status)
            }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn
          prop="publishTime"
          :label="t('operations.announcements.publishTime')"
          width="180"
          align="center"
        />
        <ElTableColumn :label="t('common.actions')" width="150" align="center">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="editAnnouncement(row)">{{
              t('common.edit')
            }}</ElButton>
            <ElButton link type="warning" size="small" @click="withdrawAnnouncement(row)">{{
              t('operations.announcements.withdraw')
            }}</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>

      <div class="flex justify-end mt-4">
        <ElPagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          layout="total, prev, pager, next, jumper"
          :total="totalItems"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { ElTable, ElTableColumn, ElButton, ElPagination, ElTag } from 'element-plus';
import { Plus } from '@element-plus/icons-vue';

import { useI18n } from '@vben/locales';

const { t } = useI18n();

type AnnouncementStatus = 'published' | 'draft';

interface Announcement {
  id: number;
  title: string;
  publisher: string;
  scope: string;
  status: AnnouncementStatus;
  publishTime: string | null;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockAnnouncements = ref<Announcement[]>([
  {
    id: 1,
    title: t('operations.announcements.mockData.title1'),
    publisher: t('operations.announcements.mockData.publisher1'),
    scope: t('operations.announcements.mockData.scope1'),
    status: 'published',
    publishTime: '2024-09-28',
  },
  {
    id: 2,
    title: t('operations.announcements.mockData.title2'),
    publisher: t('operations.announcements.mockData.publisher2'),
    scope: t('operations.announcements.mockData.scope2'),
    status: 'published',
    publishTime: '2024-09-25',
  },
  {
    id: 3,
    title: t('operations.announcements.mockData.title3'),
    publisher: t('operations.announcements.mockData.publisher3'),
    scope: t('operations.announcements.mockData.scope1'),
    status: 'draft',
    publishTime: null,
  },
  // Add more mock data
]);

const totalItems = computed(() => mockAnnouncements.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return mockAnnouncements.value.slice(start, end);
});

const getStatusType = (status: AnnouncementStatus) => {
  switch (status) {
    case 'published':
      return 'success';
    case 'draft':
      return 'info';
    default:
      return undefined;
  }
};

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const newAnnouncement = () => {
  console.log('新建公告');
};

const editAnnouncement = (announcement: Announcement) => {
  console.log('编辑公告:', announcement);
};

const withdrawAnnouncement = (announcement: Announcement) => {
  console.log('撤回公告:', announcement);
};
</script>

<style scoped>
.announcements-center footer {
  padding: 20px 0;
}
</style>
