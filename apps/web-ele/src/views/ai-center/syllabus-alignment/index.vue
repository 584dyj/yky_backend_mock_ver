<template>
  <div class="p-4 syllabus-alignment">
    <div class="bg-white p-4 rounded">
       <div class="flex items-center mb-4">
        <ElButton :icon="Upload" @click="uploadSyllabus">上传教学大纲</ElButton>
        <ElButton type="primary" :icon="Search" @click="startAnalysis" class="ml-2">开始分析</ElButton>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="chapter" label="大纲章节" />
        <ElTableColumn prop="requirement" label="要求" width="120" />
        <ElTableColumn prop="coverage" label="题库覆盖率" width="200">
           <template #default="{ row }">
            <ElProgress :percentage="row.coverage" :stroke-width="10" />
          </template>
        </ElTableColumn>
        <ElTableColumn prop="questionCount" label="题目数量" width="120" align="center" />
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
  ElProgress,
} from 'element-plus';
import { Upload, Search } from '@element-plus/icons-vue';

interface AnalysisData {
  id: number;
  chapter: string;
  requirement: '掌握' | '熟悉' | '了解';
  coverage: number;
  questionCount: number;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockAnalysisData = ref<AnalysisData[]>([
  {
    id: 1,
    chapter: '第一章：总论',
    requirement: '掌握',
    coverage: 95,
    questionCount: 50,
  },
  {
    id: 2,
    chapter: '第二章：心血管系统',
    requirement: '掌握',
    coverage: 70,
    questionCount: 88,
  },
  {
    id: 3,
    chapter: '第三章：呼吸系统',
    requirement: '熟悉',
    coverage: 45,
    questionCount: 35,
  },
  // Add more mock data
]);

const totalItems = computed(() => mockAnalysisData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return mockAnalysisData.value.slice(start, end);
});

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const uploadSyllabus = () => {
  console.log('上传教学大纲');
};

const startAnalysis = () => {
  console.log('开始分析');
};
</script>

<style scoped>
.syllabus-alignment footer {
  padding: 20px 0;
}
</style>
