<template>
  <div class="p-4 risk-warning">
    <div class="bg-white p-4 rounded">
      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="name" label="姓名" width="120" />
        <ElTableColumn prop="class" label="班级" />
        <ElTableColumn prop="riskLevel" label="风险等级" width="120" align="center">
          <template #default="{ row }">
            <ElTag :type="getRiskLevelType(row.riskLevel)">{{ row.riskLevel }}</ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn prop="avgScore" label="最近考试平均分" width="180" align="center" />
        <ElTableColumn label="操作" width="180" align="center">
          <template #default="{ row }">
            <ElButton type="primary" size="small" @click="pushLearningPackage(row)">推送学习包</ElButton>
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
import {
  ElTable,
  ElTableColumn,
  ElButton,
  ElPagination,
  ElTag,
} from 'element-plus';

type RiskLevel = '高' | '中' | '低';

interface RiskStudent {
  id: number;
  name: string;
  class: string;
  riskLevel: RiskLevel;
  avgScore: number;
}

const currentPage = ref(1);
const pageSize = ref(10);

const mockRiskData = ref<RiskStudent[]>([
  {
    id: 1,
    name: '王小明',
    class: '2021级临床5班',
    riskLevel: '高',
    avgScore: 55,
  },
  {
    id: 2,
    name: '陈静',
    class: '2021级临床5班',
    riskLevel: '中',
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
    case '高':
      return 'danger';
    case '中':
      return 'warning';
    case '低':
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
