<template>
  <div class="p-4 student-dashboard">
    <div class="bg-white p-4 rounded mb-4">
      <h2 class="text-lg font-bold mb-4">筛选条件</h2>
      <ElForm :inline="true" :model="filterForm" class="demo-form-inline">
        <ElFormItem label="年级">
          <ElSelect v-model="filterForm.grade" placeholder="选择年级" :style="{ width: '128px' }">
            <ElOption label="2021级" value="2021" />
            <ElOption label="2022级" value="2022" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="专业">
          <ElSelect v-model="filterForm.major" placeholder="选择专业" :style="{ width: '128px' }">
            <ElOption label="临床医学" value="clinical" />
            <ElOption label="麻醉学" value="anesthesia" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="班级">
          <ElSelect v-model="filterForm.class" placeholder="选择班级" :style="{ width: '128px' }">
            <ElOption label="临床5班" value="class5" />
            <ElOption label="麻醉1班" value="class1" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="考试">
          <ElSelect v-model="filterForm.exam" placeholder="选择特定考试 (可选)" :style="{ width: '128px' }">
            <ElOption label="期中测试" value="midterm" />
            <ElOption label="专项练习" value="practice" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem>
          <ElButton type="primary" @click="onSubmit">查询</ElButton>
        </ElFormItem>
      </ElForm>
    </div>

    <ElRow :gutter="16" class="mb-4">
      <ElCol :span="8">
        <ElCard shadow="hover">
          <div class="text-gray-500 text-sm mb-2">平均分</div>
          <div class="text-3xl font-bold">72.5</div>
        </ElCard>
      </ElCol>
      <ElCol :span="8">
        <ElCard shadow="hover">
          <div class="text-gray-500 text-sm mb-2">最高分</div>
          <div class="text-3xl font-bold">95</div>
        </ElCard>
      </ElCol>
      <ElCol :span="8">
        <ElCard shadow="hover">
          <div class="text-gray-500 text-sm mb-2">及格率</div>
          <ElProgress :percentage="80" :stroke-width="10" />
        </ElCard>
      </ElCol>
    </ElRow>

    <ElRow :gutter="16" class="mb-4">
      <ElCol :span="12">
        <ElCard shadow="hover">
          <h2 class="text-lg font-bold mb-4">高频错题 TOP 10</h2>
          <ElTable :data="topErrorQuestions" :style="{ width: '100%' }" border>
            <ElTableColumn prop="rank" label="排名" width="80" />
            <ElTableColumn prop="content" label="题目内容" />
            <ElTableColumn prop="errorCount" label="错误次数" width="100" />
            <ElTableColumn prop="errorRate" label="错误率" width="100">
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
          <h2 class="text-lg font-bold mb-4">分数段分布</h2>
          <div ref="scoreDistributionChart" :style="{ width: '100%', height: '300px' }"></div>
        </ElCard>
      </ElCol>
    </ElRow>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from 'vue';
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

const topErrorQuestions = ref<TopErrorQuestion[]>([
  { rank: 1, content: '关于高血压的诊断标准...', errorCount: 35, errorRate: 0.7 },
  { rank: 2, content: '心电图中的P波代表...', errorCount: 28, errorRate: 0.56 },
  { rank: 3, content: '下列哪些药物属于β受体阻断剂?', errorCount: 25, errorRate: 0.5 },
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
          name: '分数段',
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
