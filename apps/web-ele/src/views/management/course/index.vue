<template>
  <div class="p-4 course-management">
    <div class="flex items-center justify-between mb-4">
      <div>
        <p class="text-gray-500">在此管理所有课程信息、章节目录、教学视频和章节练习题。</p>
      </div>
      <ElButton type="primary" :icon="Plus" @click="addCourse">添加新课程</ElButton>
    </div>
    <ElRow :gutter="16">
      <ElCol v-for="course in mockCourses" :key="course.id" :xs="24" :sm="12" :md="8" :lg="6">
        <ElCard shadow="hover" class="mb-4">
          <template #header>
            <div class="placeholder-image w-full h-32 rounded-t-md bg-gray-200"></div>
          </template>
          <div>
            <h3 class="text-lg font-semibold">{{ course.title }}</h3>
            <p class="text-sm text-gray-600 mt-2 h-12 overflow-hidden">{{ course.description }}</p>
          </div>
          <template #footer>
            <div class="flex justify-between items-center">
              <ElLink type="primary">管理章节</ElLink>
              <ElLink type="primary">编辑课程</ElLink>
            </div>
          </template>
        </ElCard>
      </ElCol>
    </ElRow>
  </div>
</template>

<script lang="ts" setup>
import {
  ElButton,
  ElCard,
  ElCol,
  ElLink,
  ElRow,
} from 'element-plus';
import { Plus } from '@element-plus/icons-vue';
import { ref } from 'vue';

interface Course {
  id: number;
  title: string;
  description: string;
}

const mockCourses = ref<Course[]>([
  {
    id: 1,
    title: '内科学',
    description: '系统阐述内科学常见疾病的病因、发病机制、临床表现、诊断和防治的...',
  },
  {
    id: 2,
    title: '药理学',
    description: '研究药物与机体相互作用及其规律和作用机制的一门科学。',
  },
  {
    id: 3,
    title: '儿科学',
    description: '全面系统地阐述了儿科疾病的诊断、治疗、预防等方面的知识。',
  },
  {
    id: 4,
    title: '外科学',
    description: '是临床医学的一个重要学科,主要研究外科疾病的发生、发展规律以及...',
  },
  {
    id: 5,
    title: '病理学',
    description: '研究疾病发生的原因、发生机制、发展规律以及疾病过程中机体的形态...',
  },
  {
    id: 6,
    title: '解剖学',
    description: '是研究正常人体形态结构的科学,属于生物科学的范畴。',
  },
]);

const addCourse = () => {
  console.log('添加新课程');
  // 这里可以添加打开弹窗等逻辑
};
</script>

<style scoped>
.course-management .el-card__header {
  padding: 0;
}
.course-management .el-card__footer {
  padding: 10px 20px;
  border-top: 1px solid var(--el-card-border-color);
}
.placeholder-image {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
}
</style>

