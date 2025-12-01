<template>
  <div class="p-4 daily-practice">
    <div class="flex items-center justify-between mb-4">
      <div class="flex space-x-2">
        <ElButton :icon="DocumentCopy" @click="importFromBank">{{
          t('assessment.dailyPractice.importFromBank')
        }}</ElButton>
        <ElButton type="primary" :icon="Plus" @click="newTopic">{{
          t('assessment.dailyPractice.newTopic')
        }}</ElButton>
      </div>
    </div>

    <div class="bg-white p-4 rounded">
      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn
          prop="topicName"
          :label="t('assessment.dailyPractice.topicName')"
        />
        <ElTableColumn
          prop="source"
          :label="t('assessment.dailyPractice.source')"
          width="120"
          align="center"
        >
          <template #default="{ row }">
            <ElTag :type="row.source === 'fromBank' ? 'primary' : 'success'">{{
              t('assessment.dailyPractice.sourceType.' + row.source)
            }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn
          prop="questionCount"
          :label="t('assessment.dailyPractice.questionCount')"
          width="100"
          align="center"
        />
        <ElTableColumn
          prop="creator"
          :label="t('assessment.dailyPractice.creator')"
          width="120"
          align="center"
        />
        <ElTableColumn
          prop="createDate"
          :label="t('assessment.dailyPractice.createDate')"
          width="150"
          align="center"
        />
        <ElTableColumn :label="t('common.actions')" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="viewProgress(row)">{{
              t('assessment.dailyPractice.viewProgress')
            }}</ElButton>
            <ElButton link type="primary" size="small" @click="maintainQuestions(row)">{{
              t('assessment.dailyPractice.maintainQuestions')
            }}</ElButton>
            <ElButton link type="danger" size="small" @click="deleteTopic(row)">{{
              t('common.delete')
            }}</ElButton>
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
import { ElTable, ElTableColumn, ElButton, ElPagination, ElTag } from 'element-plus';
import { Plus, DocumentCopy } from '@element-plus/icons-vue';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

interface PracticeTopic {
  id: number;
  topicName: string;
  source: 'fromBank' | 'manual';
  questionCount: number;
  creator: string;
  createDate: string;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockPracticeData = ref<PracticeTopic[]>([
  {
    id: 1,
    topicName: t('assessment.dailyPractice.mockData.name1'),
    source: 'fromBank',
    questionCount: 150,
    creator: t('assessment.dailyPractice.mockData.creator1'),
    createDate: '2025-08-01',
  },
  {
    id: 2,
    topicName: t('assessment.dailyPractice.mockData.name2'),
    source: 'manual',
    questionCount: 50,
    creator: t('assessment.dailyPractice.mockData.creator2'),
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

