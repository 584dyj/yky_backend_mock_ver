<template>
  <div class="p-4 exam-management">
    <ElTabs v-model="activeTab">
      <ElTabPane :label="t('assessment.examManagement.dailyTestTitle')" name="daily">
        <div class="bg-white p-4 rounded">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold">{{ t('assessment.examManagement.dailyTestTitle') }}</h2>
            <ElButton type="primary" :icon="Plus" @click="createTest">{{
              t('assessment.examManagement.createTest')
            }}</ElButton>
          </div>

          <ElTable :data="pagedData" :style="{ width: '100%' }" border>
            <ElTableColumn type="index" :label="t('common.index')" width="80" />
            <ElTableColumn
              prop="testName"
              :label="t('assessment.examManagement.testName')"
            />
            <ElTableColumn prop="status" :label="t('common.status')" width="120" align="center">
              <template #default="{ row }">
                <ElTag :type="getStatusType(row.status)">{{
                  t('assessment.examManagement.status.' + row.status)
                }}</ElTag>
              </template>
            </ElTableColumn>
            <ElTableColumn
              prop="targetClass"
              :label="t('assessment.examManagement.targetClass')"
            />
            <ElTableColumn
              prop="date"
              :label="t('assessment.examManagement.date')"
              width="150"
              align="center"
            />
            <ElTableColumn :label="t('common.actions')" width="180" align="center">
              <template #default="{ row }">
                <ElButton link type="primary" size="small" @click="viewAnalysis(row)">{{
                  t('assessment.examManagement.viewAnalysis')
                }}</ElButton>
              </template>
            </ElTableColumn>
          </ElTable>

          <div class="flex justify-end mt-4">
            <ElPagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              layout="total, prev, pager, next, jumper"
              :total="totalTests"
              @current-change="handlePageChange"
            />
          </div>
        </div>
      </ElTabPane>
      <ElTabPane :label="t('assessment.examManagement.termTestTitle')" name="term">
        <!-- Term exam management content goes here -->
        <div class="p-4 bg-white rounded">
          {{ t('common.toBeDeveloped') }}
        </div>
      </ElTabPane>
    </ElTabs>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import {
  ElTabs,
  ElTabPane,
  ElTable,
  ElTableColumn,
  ElButton,
  ElPagination,
  ElTag,
} from 'element-plus';
import { Plus } from '@element-plus/icons-vue';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

type TestStatus = 'inProgress' | 'finished' | 'toBePublished';

interface TestData {
  id: number;
  testName: string;
  status: TestStatus;
  targetClass: string;
  date: string;
}

const activeTab = ref('daily');
const currentPage = ref(1);
const pageSize = ref(10);

const mockTestData = ref<TestData[]>([
  {
    id: 1,
    testName: t('assessment.examManagement.mockData.name1'),
    status: 'inProgress',
    targetClass: t('assessment.examManagement.mockData.class1'),
    date: '2024-10-15',
  },
  {
    id: 2,
    testName: t('assessment.examManagement.mockData.name2'),
    status: 'finished',
    targetClass: t('assessment.examManagement.mockData.class2'),
    date: '2024-09-20',
  },
  {
    id: 3,
    testName: t('assessment.examManagement.mockData.name3'),
    status: 'toBePublished',
    targetClass: t('assessment.examManagement.mockData.class3'),
    date: '2024-11-01',
  },
  // Add more mock data
]);

const totalTests = computed(() => mockTestData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return mockTestData.value.slice(start, end);
});

const getStatusType = (status: TestStatus) => {
  switch (status) {
    case 'inProgress':
      return 'primary';
    case 'finished':
      return 'info';
    case 'toBePublished':
      return 'warning';
    default:
      return undefined;
  }
};

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const createTest = () => {
  console.log('创建新测验');
};

const viewAnalysis = (row: TestData) => {
  console.log('查看分析小结:', row);
};
</script>

<style scoped>
.exam-management footer {
  padding: 20px 0;
}
</style>

