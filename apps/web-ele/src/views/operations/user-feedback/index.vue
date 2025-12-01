<template>
  <div class="p-4 user-feedback-center">
    <div class="bg-white p-4 rounded">
      <div class="flex justify-start mb-4">
        <ElSelect
          v-model="filterStatus"
          :placeholder="t('operations.userFeedback.status.all')"
          clearable
          style="width: 150px"
        >
          <ElOption :label="t('operations.userFeedback.status.pending')" value="pending" />
          <ElOption :label="t('operations.userFeedback.status.processing')" value="processing" />
          <ElOption :label="t('operations.userFeedback.status.accepted')" value="accepted" />
        </ElSelect>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn
          prop="content"
          :label="t('operations.userFeedback.content')"
          show-overflow-tooltip
        />
        <ElTableColumn prop="submitter" :label="t('operations.userFeedback.submitter')" width="120" />
        <ElTableColumn
          prop="feedbackType"
          :label="t('operations.userFeedback.feedbackType')"
          width="150"
        >
          <template #default="{ row }">
            {{ t('operations.userFeedback.type.' + row.feedbackType) }}
          </template>
        </ElTableColumn>
        <ElTableColumn prop="status" :label="t('common.status')" width="120" align="center">
          <template #default="{ row }">
            <ElTag :type="getStatusType(row.status)">{{
              t('operations.userFeedback.status.' + row.status)
            }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn
          prop="submissionTime"
          :label="t('common.submissionTime')"
          width="180"
          align="center"
        />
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
import { ElTable, ElTableColumn, ElSelect, ElOption, ElPagination, ElTag } from 'element-plus';

import { useI18n } from '@vben/locales';

const { t } = useI18n();

type FeedbackStatus = 'pending' | 'accepted' | 'processing';
type FeedbackType = 'bugReport' | 'suggestion' | 'problem';

interface Feedback {
  id: number;
  content: string;
  submitter: string;
  feedbackType: FeedbackType;
  status: FeedbackStatus;
  submissionTime: string;
}

const filterStatus = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

const mockFeedbackData = ref<Feedback[]>([
  {
    id: 1,
    content: '关于高血压的诊断标准这道题的解析有误。',
    submitter: '罗仕琦',
    feedbackType: 'bugReport',
    status: 'pending',
    submissionTime: '2024-09-29',
  },
  {
    id: 2,
    content: 'we need night mode for better user experience during late hours.',
    submitter: 'cooper james',
    feedbackType: 'suggestion',
    status: 'accepted',
    submissionTime: '2024-09-27',
  },
  {
    id: 3,
    content: '考试过程中有时会卡顿。',
    submitter: '黄永懿',
    feedbackType: 'problem',
    status: 'processing',
    submissionTime: '2024-09-26',
  },
  // Add more mock data
]);

const filteredData = computed(() => {
  if (!filterStatus.value) {
    return mockFeedbackData.value;
  }
  return mockFeedbackData.value.filter((item) => item.status === filterStatus.value);
});

const totalItems = computed(() => filteredData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredData.value.slice(start, end);
});

const getStatusType = (status: FeedbackStatus) => {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'accepted':
      return 'success';
    case 'processing':
      return 'primary';
    default:
      return 'info';
  }
};

const handlePageChange = (page: number) => {
  currentPage.value = page;
};
</script>

<style scoped>
.user-feedback-center footer {
  padding: 20px 0;
}
</style>
