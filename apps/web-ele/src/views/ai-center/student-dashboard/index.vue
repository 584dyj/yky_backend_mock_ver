<template>
  <div class="p-4 student-dashboard">
    <div class="bg-white p-4 rounded mb-4">
      <h2 class="text-lg font-bold mb-4">{{ t('ai-center.studentDashboard.filterTitle') }}</h2>
      <ElForm :inline="true" :model="filterForm" class="demo-form-inline">
        <ElFormItem :label="t('ai-center.studentDashboard.grade')">
          <ElSelect
            v-model="filterForm.grade"
            :placeholder="t('ai-center.studentDashboard.selectGrade')"
            :style="{ width: '128px' }"
          >
            <ElOption :label="t('ai-center.studentDashboard.grade2021')" value="2021" />
            <ElOption :label="t('ai-center.studentDashboard.grade2022')" value="2022" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem :label="t('ai-center.studentDashboard.major')">
          <ElSelect
            v-model="filterForm.major"
            :placeholder="t('ai-center.studentDashboard.selectMajor')"
            :style="{ width: '128px' }"
          >
            <ElOption :label="t('ai-center.studentDashboard.majorClinical')" value="clinical" />
            <ElOption :label="t('ai-center.studentDashboard.majorAnesthesia')" value="anesthesia" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem :label="t('ai-center.studentDashboard.class')">
          <ElSelect
            v-model="filterForm.class"
            :placeholder="t('ai-center.studentDashboard.selectClass')"
            :style="{ width: '128px' }"
          >
            <ElOption :label="t('ai-center.studentDashboard.class5')" value="class5" />
            <ElOption :label="t('ai-center.studentDashboard.class1')" value="class1" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem :label="t('ai-center.studentDashboard.exam')">
          <ElSelect
            v-model="filterForm.exam"
            :placeholder="t('ai-center.studentDashboard.selectExam')"
            :style="{ width: '128px' }"
          >
            <ElOption :label="t('ai-center.studentDashboard.examMidterm')" value="midterm" />
            <ElOption :label="t('ai-center.studentDashboard.examPractice')" value="practice" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem>
          <ElButton type="primary" @click="onSubmit">{{ t('common.query') }}</ElButton>
        </ElFormItem>
      </ElForm>
    </div>

    <ElRow :gutter="16" class="mb-4">
      <ElCol :span="8">
        <ElCard shadow="hover">
          <div class="text-gray-500 text-sm mb-2">
            {{ t('ai-center.studentDashboard.avgScore') }}
          </div>
          <div class="text-3xl font-bold">72.5</div>
        </ElCard>
      </ElCol>
      <ElCol :span="8">
        <ElCard shadow="hover">
          <div class="text-gray-500 text-sm mb-2">
            {{ t('ai-center.studentDashboard.maxScore') }}
          </div>
          <div class="text-3xl font-bold">95</div>
        </ElCard>
      </ElCol>
      <ElCol :span="8">
        <ElCard shadow="hover">
          <div class="text-gray-500 text-sm mb-2">
            {{ t('ai-center.studentDashboard.passRate') }}
          </div>
          <ElProgress :percentage="80" :stroke-width="10" />
        </ElCard>
      </ElCol>
    </ElRow>

    <ElRow :gutter="16" class="mb-4">
      <ElCol :span="12">
        <ElCard shadow="hover">
          <h2 class="text-lg font-bold mb-4">{{ t('ai-center.studentDashboard.topErrors') }}</h2>
          <ElTable :data="topErrorQuestions" :style="{ width: '100%' }" border>
            <ElTableColumn
              prop="rank"
              :label="t('ai-center.studentDashboard.rank')"
              width="80"
            />
            <ElTableColumn
              prop="content"
              :label="t('ai-center.studentDashboard.questionContent')"
            />
            <ElTableColumn
              prop="errorCount"
              :label="t('ai-center.studentDashboard.errorCount')"
              width="100"
            />
            <ElTableColumn
              prop="errorRate"
              :label="t('ai-center.studentDashboard.errorRate')"
              width="100"
            >
              <template #default="{ row }">
                <span :class="row.errorRate > 0.6 ? 'text-red-500' : 'text-orange-500'">{{
                  (row.errorRate * 100).toFixed(0) + '%'
                }}</span>
              </template>
            </ElTableColumn>
          </ElTable>
        </ElCard>
      </ElCol>
      <ElCol :span="12">
        <ElCard shadow="hover">
          <h2 class="text-lg font-bold mb-4">
            {{ t('ai-center.studentDashboard.scoreDistribution') }}
          </h2>
          <div ref="scoreDistributionChart" :style="{ width: '100%', height: '300px' }"></div>
        </ElCard>
      </ElCol>
    </ElRow>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, computed } from 'vue';
import {
  ElRow,
  ElCol,
  ElCard,
  ElForm,
  ElFormItem,
  ElSelect,
  ElOption,
  ElButton,
  ElProgress,
  ElTable,
  ElTableColumn,
} from 'element-plus';
import * as echarts from 'echarts';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

interface FilterForm {
  grade: string;
  major: string;
  class: string;
  exam: string;
}

interface TopErrorQuestion {
  rank: number;
  content: string;
  errorCount: number;
  errorRate: number;
}

const filterForm = reactive<FilterForm>({
  grade: '',
  major: '',
  class: '',
  exam: '',
});

const onSubmit = () => {
  console.log('查询条件:', filterForm);
  // Implement data fetching based on filters
};

const topErrorQuestions = computed<TopErrorQuestion[]>(() => [
  {
    rank: 1,
    content: t('ai-center.studentDashboard.mockData.q1'),
    errorCount: 35,
    errorRate: 0.7,
  },
  {
    rank: 2,
    content: t('ai-center.studentDashboard.mockData.q2'),
    errorCount: 28,
    errorRate: 0.56,
  },
  {
    rank: 3,
    content: t('ai-center.studentDashboard.mockData.q3'),
    errorCount: 25,
    errorRate: 0.5,
  },
  // More mock data
]);

const scoreDistributionChart = ref<HTMLElement | null>(null);

onMounted(() => {
  if (scoreDistributionChart.value) {
    const myChart = echarts.init(scoreDistributionChart.value);
    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      xAxis: {
        type: 'category',
        data: ['<60', '60-70', '70-80', '80-90', '>90'],
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: t('ai-center.studentDashboard.scoreRange'),
          type: 'bar',
          data: [5, 10, 20, 15, 5],
          itemStyle: {
            color: '#409EFF',
          },
        },
      ],
    };
    myChart.setOption(option);
  }
});
</script>

<style scoped>
.student-dashboard footer {
  padding: 20px 0;
}
.demo-form-inline .el-form-item {
  margin-right: 20px;
}
</style>
