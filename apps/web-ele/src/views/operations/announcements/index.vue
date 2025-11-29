<template>
  <div class="p-4 announcements-center">
    <div class="bg-white p-4 rounded">
       <div class="flex justify-start mb-4">
        <ElButton type="primary" :icon="Plus" @click="newAnnouncement">新建公告</ElButton>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="title" label="标题" />
        <ElTableColumn prop="publisher" label="发布人" width="120" />
        <ElTableColumn prop="scope" label="发布范围" width="150" />
        <ElTableColumn prop="status" label="状态" width="120" align="center">
          <template #default="{ row }">
            <ElTag :type="getStatusType(row.status)">{{ row.status }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn prop="publishTime" label="发布时间" width="180" align="center" />
        <ElTableColumn label="操作" width="150" align="center">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="editAnnouncement(row)">编辑</ElButton>
            <ElButton link type="warning" size="small" @click="withdrawAnnouncement(row)">撤回</ElButton>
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
import {
  ElTable,
  ElTableColumn,
  ElButton,
  ElPagination,
  ElTag,
} from 'element-plus';
import { Plus } from '@element-plus/icons-vue';

type AnnouncementStatus = '已发布' | '草稿';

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
    title: '关于国庆节放假期间练习安排的通知',
    publisher: '教务处',
    scope: '全平台',
    status: '已发布',
    publishTime: '2024-09-28',
  },
  {
    id: 2,
    title: '内科学第一次摸底测试即将开始',
    publisher: '王老师',
    scope: '2021级临床5班',
    status: '已发布',
    publishTime: '2024-09-25',
  },
  {
    id: 3,
    title: '平台新功能上线预告',
    publisher: '管理员',
    scope: '全平台',
    status: '草稿',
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
    case '已发布':
      return 'success';
    case '草稿':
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
