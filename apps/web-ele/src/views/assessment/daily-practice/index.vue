<template>
  <div class="p-4 daily-practice">
    <div class="flex items-center justify-between mb-4">
      <div class="flex space-x-2">
        <ElButton :icon="DocumentCopy" @click="importFromBank">从题库导入</ElButton>
        <ElButton type="primary" :icon="Plus" @click="newTopic">新建专题</ElButton>
      </div>
    </div>

    <div class="bg-white p-4 rounded">
      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="topicName" label="专题名称" />
        <ElTableColumn prop="source" label="来源" width="120" align="center">
          <template #default="{ row }">
            <ElTag :type="row.source === '题库导入' ? 'primary' : 'success'">{{ row.source }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn prop="questionCount" label="题目数" width="100" align="center" />
        <ElTableColumn prop="creator" label="创建人" width="120" align="center" />
        <ElTableColumn prop="createDate" label="创建日期" width="150" align="center" />
        <ElTableColumn label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="viewProgress(row)">查看进度</ElButton>
            <ElButton link type="primary" size="small" @click="maintainQuestions(row)">维护习题</ElButton>
            <ElButton link type="danger" size="small" @click="deleteTopic(row)">删除</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>

      <div class="flex justify-end mt-4">
        <ElPagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          layout="total, prev, pager, next, jumper"
          :total="totalTopics"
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
import { Plus, DocumentCopy } from '@element-plus/icons-vue';

interface PracticeTopic {
  id: number;
  topicName: string;
  source: '题库导入' | '手动创建';
  questionCount: number;
  creator: string;
  createDate: string;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockPracticeData = ref<PracticeTopic[]>([
  {
    id: 1,
    topicName: '内科学-呼吸系统疾病-强化练习',
    source: '题库导入',
    questionCount: 150,
    creator: '张三',
    createDate: '2025-08-01',
  },
  {
    id: 2,
    topicName: '诊断学-心电图专项突破',
    source: '手动创建',
    questionCount: 50,
    creator: '李四',
    createDate: '2025-08-15',
  },
  // Add more mock data to test pagination
]);

const totalTopics = computed(() => mockPracticeData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return mockPracticeData.value.slice(start, end);
});

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const importFromBank = () => {
  console.log('从题库导入');
};
const newTopic = () => {
  console.log('新建专题');
};
const viewProgress = (row: PracticeTopic) => {
  console.log('查看进度:', row);
};
const maintainQuestions = (row: PracticeTopic) => {
  console.log('维护习题:', row);
};
const deleteTopic = (row: PracticeTopic) => {
  console.log('删除专题:', row);
};
</script>

<style scoped>
.daily-practice footer {
  padding: 20px 0;
}
</style>

