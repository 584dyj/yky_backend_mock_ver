<template>
  <div class="p-4 user-feedback-center">
    <div class="bg-white p-4 rounded">
      <div class="flex justify-start mb-4">
        <ElSelect v-model="filterStatus" placeholder="所有状态" clearable style="width: 150px">
          <ElOption label="待处理" value="pending" />
          <ElOption label="处理中" value="processing" />
          <ElOption label="已采纳" value="accepted" />
        </ElSelect>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="content" label="反馈内容" show-overflow-tooltip />
        <ElTableColumn prop="submitter" label="反馈人" width="120" />
        <ElTableColumn prop="feedbackType" label="反馈类型" width="150" />
        <ElTableColumn prop="status" label="状态" width="120" align="center">
          <template #default="{ row }">
            <ElTag :type="getStatusType(row.status)">{{ row.status }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn prop="submissionTime" label="提交时间" width="180" align="center" />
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
  ElSelect,
  ElOption,
  ElPagination,
  ElTag,
} from 'element-plus';

type FeedbackStatus = '待处理' | '已采纳' | '处理中';
type FeedbackType = '题目纠错' | '功能建议' | '问题反馈';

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
    content: '关于高血压的诊断标准这道题的解析有误...',
    submitter: '张三',
    feedbackType: '题目纠错',
    status: '待处理',
    submissionTime: '2024-09-29',
  },
  {
    id: 2,
    content: '建议增加夜间模式',
    submitter: '李四',
    feedbackType: '功能建议',
    status: '已采纳',
    submissionTime: '2024-09-27',
  },
  {
    id: 3,
    content: '考试的时候偶尔会卡顿',
    submitter: '王五',
    feedbackType: '问题反馈',
    status: '处理中',
    submissionTime: '2024-09-26',
  },
  // Add more mock data
]);

const filteredData = computed(() => {
  if (!filterStatus.value) {
    return mockFeedbackData.value;
  }
  return mockFeedbackData.value.filter(item => item.status === filterStatus.value);
});


const totalItems = computed(() => filteredData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredData.value.slice(start, end);
});

const getStatusType = (status: FeedbackStatus) => {
  switch (status) {
    case '待处理':
      return 'warning';
    case '已采纳':
      return 'success';
    case '处理中':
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
