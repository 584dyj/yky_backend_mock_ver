<template>
  <div class="p-4 exam-management">
    <ElTabs v-model="activeTab">
      <ElTabPane label="日常测验管理" name="daily">
        <div class="bg-white p-4 rounded">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold">日常测验管理</h2>
            <ElButton type="primary" :icon="Plus" @click="createTest">创建新测验</ElButton>
          </div>

          <ElTable :data="pagedData" :style="{ width: '100%' }" border>
            <ElTableColumn type="index" label="#" width="80" />
            <ElTableColumn prop="testName" label="考试名称" />
            <ElTableColumn prop="status" label="状态" width="120" align="center">
              <template #default="{ row }">
                <ElTag :type="getStatusType(row.status)">{{ row.status }}</ElTag>
              </template>
            </ElTableColumn>
            <ElTableColumn prop="targetClass" label="面向班级" />
            <ElTableColumn prop="date" label="日期" width="150" align="center" />
            <ElTableColumn label="操作" width="180" align="center">
              <template #default="{ row }">
                <ElButton link type="primary" size="small" @click="viewAnalysis(row)">查看分析小结</ElButton>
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
      <ElTabPane label="期中期末考试管理" name="term">
        <!-- Term exam management content goes here -->
        <div class="p-4 bg-white rounded">
          待开发...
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

type TestStatus = '进行中' | '已结束' | '待发布';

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
    testName: '临床医学2024期中测试',
    status: '进行中',
    targetClass: '2021级临床5班',
    date: '2024-10-15',
  },
  {
    id: 2,
    testName: '基础医学入门测验',
    status: '已结束',
    targetClass: '2022级全体',
    date: '2024-09-20',
  },
  {
    id: 3,
    testName: '药理学专项练习',
    status: '待发布',
    targetClass: '2021级药学1班',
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
    case '进行中':
      return 'primary';
    case '已结束':
      return 'info';
    case '待发布':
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

