<template>
  <div class="p-4 syllabus-alignment">
    <div class="bg-white p-4 rounded">
      <div class="flex items-center mb-4">
        <ElButton :icon="Upload" @click="uploadSyllabus">{{
          t('ai-center.syllabusAlignment.uploadSyllabus')
        }}</ElButton>
        <ElButton type="primary" :icon="Search" @click="startAnalysis" class="ml-2">{{
          t('ai-center.syllabusAlignment.startAnalysis')
        }}</ElButton>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn
          prop="chapter"
          :label="t('ai-center.syllabusAlignment.chapter')"
        />
        <ElTableColumn
          prop="requirement"
          :label="t('ai-center.syllabusAlignment.requirement')"
          width="120"
        >
          <template #default="{ row }">
            {{ t('ai-center.syllabusAlignment.requirements.' + row.requirement) }}
          </template>
        </ElTableColumn>
        <ElTableColumn
          prop="coverage"
          :label="t('ai-center.syllabusAlignment.coverage')"
          width="200"
        >
          <template #default="{ row }">
            <ElProgress :percentage="row.coverage" :stroke-width="10" />
          </template>
        </ElTableColumn>
        <ElTableColumn
          prop="questionCount"
          :label="t('ai-center.syllabusAlignment.questionCount')"
          width="120"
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
import { ElTable, ElTableColumn, ElButton, ElPagination, ElProgress } from 'element-plus';
import { Upload, Search } from '@element-plus/icons-vue';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

interface AnalysisData {
  id: number;
  chapter: string;
  requirement: 'master' | 'familiar' | 'understand';
  coverage: number;
  questionCount: number;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockAnalysisData = ref<AnalysisData[]>([
  {
    id: 1,
    chapter: t('ai-center.syllabusAlignment.mockData.chapter1'),
    requirement: 'master',
    coverage: 95,
    questionCount: 50,
  },
  {
    id: 2,
    chapter: t('ai-center.syllabusAlignment.mockData.chapter2'),
    requirement: 'master',
    coverage: 70,
    questionCount: 88,
  },
  {
    id: 3,
    chapter: t('ai-center.syllabusAlignment.mockData.chapter3'),
    requirement: 'familiar',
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
