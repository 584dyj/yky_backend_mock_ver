<template>
  <div class="p-4 risk-warning">
    <div class="bg-white p-4 rounded">
      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="name" :label="t('common.name')" width="120" />
        <ElTableColumn prop="class" :label="t('management.student.class')" />
        <ElTableColumn
          prop="riskLevel"
          :label="t('ai-center.riskWarning.riskLevel')"
          width="120"
          align="center"
        >
          <template #default="{ row }">
            <ElTag :type="getRiskLevelType(row.riskLevel)">{{
              t('ai-center.riskWarning.levels.' + row.riskLevel)
            }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn
          prop="avgScore"
          :label="t('ai-center.riskWarning.avgScore')"
          width="180"
          align="center"
        />
        <ElTableColumn :label="t('common.actions')" width="180" align="center">
          <template #default="{ row }">
            <ElButton type="primary" size="small" @click="pushLearningPackage(row)">{{
              t('ai-center.riskWarning.pushPackage')
            }}</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>

      <div class="flex justify-end mt-4">
        <ElPagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          layout="total, prev, pager, next, jumper"
          :total="totalStudents"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { ElTable, ElTableColumn, ElButton, ElPagination, ElTag } from 'element-plus';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

type RiskLevel = 'high' | 'medium' | 'low';

interface RiskStudent {
  id: number;
  name: string;
  class: string;
  riskLevel: RiskLevel;
  avgScore: number;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockRiskData = computed<RiskStudent[]>(() => [
  {
    id: 1,
    name: t('management.student.mockData.name1'),
    class: t('management.student.mockData.class1'),
    riskLevel: 'high',
    avgScore: 55,
  },
  {
    id: 2,
    name: t('ai-center.riskWarning.mockData.name1'),
    class: t('management.student.mockData.class1'),
    riskLevel: 'medium',
    avgScore: 68,
  },
  // Add more mock data
]);

const totalStudents = computed(() => mockRiskData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return mockRiskData.value.slice(start, end);
});

const getRiskLevelType = (level: RiskLevel) => {
  switch (level) {
    case 'high':
      return 'danger';
    case 'medium':
      return 'warning';
    case 'low':
      return 'success';
    default:
      return 'info';
  }
};

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const pushLearningPackage = (student: RiskStudent) => {
  console.log('推送学习包给:', student);
};
</script>

<style scoped>
.risk-warning footer {
  padding: 20px 0;
}
</style>
