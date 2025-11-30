<template>
  <div class="p-4 course-management">
    <!-- 顶部操作区 -->
    <div class="flex items-center justify-between mb-4">
      <div>
      </div>
      <ElButton type="primary" :icon="Plus" @click="handleAdd">添加新课程</ElButton>
    </div>

    <!-- 课程列表卡片 -->
    <ElRow :gutter="16">
      <ElCol v-for="course in mockCourses" :key="course.id" :xs="24" :sm="12" :md="8" :lg="6">
        <ElCard shadow="hover" class="mb-4">
          <template #header>
            <!-- 改造点 1: 将 SVG 占位图替换为真实的 <img> 标签 -->
            <div class="w-full h-40">
              <img
                :src="`/${course.coverImage}`"
                :alt="course.title"
                class="w-full h-full object-cover rounded-t-md"
                @error="handleImageError"
              >
            </div>
          </template>
          <div>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold">{{ course.title }}</h3>
              <ElTag :type="course.status === 'published' ? 'success' : 'info'">
                {{ course.status === 'published' ? '已上架' : '已下架' }}
              </ElTag>
            </div>
            <p class="text-sm text-gray-600 mt-2 h-12 overflow-hidden">{{ course.description }}</p>
          </div>
          <template #footer>
            <div class="flex justify-between items-center">
              <ElButton
                v-if="course.status === 'unpublished'"
                type="success"
                size="small"
                plain
                @click="handleStatusChange(course)"
              >
                上架课程
              </ElButton>
              <ElButton
                v-if="course.status === 'published'"
                type="warning"
                size="small"
                plain
                @click="handleStatusChange(course)"
              >
                下架课程
              </ElButton>
              <div class="flex items-center gap-4">
                <ElLink type="primary" @click="handleEdit(course)">修改信息</ElLink>
                <ElLink type="danger" @click="handleDelete(course.id)">删除课程</ElLink>
              </div>
            </div>
          </template>
        </ElCard>
      </ElCol>
    </ElRow>

    <!-- 添加/编辑课程的对话框 -->
    <ElDialog
      v-model="dialogVisible"
      :title="dialogMode === 'add' ? '添加新课程' : '编辑课程'"
      width="500px"
      @close="handleCancel"
    >
      <ElForm ref="formRef" :model="courseForm" :rules="formRules" label-width="100px">
        <ElFormItem label="课程标题" prop="title">
          <ElInput v-model="courseForm.title" placeholder="请输入课程标题" />
        </ElFormItem>
        <ElFormItem label="课程描述" prop="description">
          <ElInput
            v-model="courseForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入课程描述"
          />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <span class="dialog-footer">
          <ElButton @click="handleCancel">取 消</ElButton>
          <ElButton type="primary" @click="handleConfirm">确 定</ElButton>
        </span>
      </template>
    </ElDialog>
  </div>
</template>

<script lang="ts" setup>
import {
  ElButton,
  ElCard,
  ElCol,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElLink,
  ElMessage,
  ElMessageBox,
  ElRow,
  ElTag,
} from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import { Plus } from '@element-plus/icons-vue';
import { ref, reactive } from 'vue';

// --- 改造点 3: 更新数据接口和模拟数据 ---
interface Course {
  id: number;
  title: string;
  description: string;
  status: 'published' | 'unpublished';
  coverImage: string; // 添加封面图属性
}

const mockCourses = ref<Course[]>([
  { id: 1, title: '内科学', description: '系统阐述内科学常见疾病的病因...', status: 'published', coverImage: '大纲对齐.png' },
  { id: 2, title: '药理学', description: '研究药物与机体相互作用及其规律...', status: 'published', coverImage: '风险预警.png' },
  { id: 3, title: '儿科学', description: '全面系统地阐述了儿科疾病的诊断...', status: 'unpublished', coverImage: '教师管理.png' },
  { id: 4, title: '外科学', description: '是临床医学的一个重要学科...', status: 'published', coverImage: '考试管理.png' },
  { id: 5, title: '病理学', description: '研究疾病发生的原因、发生机制...', status: 'unpublished', coverImage: '课程管理.png' },
  { id: 6, title: '解剖学', description: '是研究正常人体形态结构的科学...', status: 'unpublished', coverImage: '日常练习.png' },
]);

// --- 对话框和表单相关状态 ---
const dialogVisible = ref(false);
const dialogMode = ref<'add' | 'edit'>('add');
const formRef = ref<FormInstance | null>(null);

// 改造点 4: 更新表单数据模型和验证规则
const courseForm = reactive<Partial<Course>>({
  id: undefined,
  title: '',
  description: '',
  status: 'unpublished',
  coverImage: '', // 添加字段
});

const formRules: FormRules = {
  title: [{ required: true, message: '课程标题不能为空', trigger: 'blur' }],
  description: [{ required: true, message: '课程描述不能为空', trigger: 'blur' }],
};

// --- CRUD 函数 ---

const handleStatusChange = (course: Course) => {
  const actionText = course.status === 'published' ? '下架' : '上架';
  ElMessageBox.confirm(`确定要${actionText}《${course.title}》这门课程吗？`, '状态变更确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    const targetCourse = mockCourses.value.find(c => c.id === course.id);
    if (targetCourse) {
      targetCourse.status = targetCourse.status === 'published' ? 'unpublished' : 'published';
      ElMessage({ type: 'success', message: `${actionText}成功!` });
    }
  }).catch(() => {});
};

const handleAdd = () => {
  dialogMode.value = 'add';
  // 重置表单
  courseForm.id = undefined;
  courseForm.title = '';
  courseForm.description = '';
  courseForm.status = 'unpublished';
  courseForm.coverImage = ''; // 重置
  dialogVisible.value = true;
};

const handleEdit = (course: Course) => {
  dialogMode.value = 'edit';
  Object.assign(courseForm, course);
  dialogVisible.value = true;
};

const handleDelete = (id: number) => {
  ElMessageBox.confirm('确定要删除这门课程吗？此操作不可撤销。', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    mockCourses.value = mockCourses.value.filter(c => c.id !== id);
    ElMessage({ type: 'success', message: '删除成功!' });
  }).catch(() => {});
};

// 改造点 5: 更新 handleConfirm 逻辑
const handleConfirm = async () => {
  if (!formRef.value) return;
  await formRef.value.validate((valid) => {
    if (valid) {
      if (dialogMode.value === 'add') {
        mockCourses.value.unshift({
          id: Date.now(),
          title: courseForm.title!,
          description: courseForm.description!,
          status: 'unpublished',
          coverImage: courseForm.coverImage!, // 保存封面图
        });
        ElMessage.success('课程添加成功！');
      } else {
        const index = mockCourses.value.findIndex(c => c.id === courseForm.id);
        if (index !== -1) {
          mockCourses.value[index] = { ...mockCourses.value[index], ...courseForm } as Course;
        }
        ElMessage.success('课程更新成功！');
      }
      dialogVisible.value = false;
    } else {
      ElMessage.error('请检查表单输入！');
    }
  });
};

const handleCancel = () => {
  dialogVisible.value = false;
  formRef.value?.resetFields();
};

// 图片加载失败时的处理函数
const handleImageError = (event: Event) => {
  // 当图片加载失败时，显示一个默认的占位图
  (event.target as HTMLImageElement).src = '/111.png'; // 确保 public 目录下有这个文件
};

</script>

<style scoped>
.course-management .el-card__header {
  padding: 0;
  border-bottom: none; /* 移除头部和身体之间的边框，让图片无缝连接 */
}
.course-management .el-card__body {
  padding-top: 15px; /* 增加一点内边距 */
}
.course-management .el-card__footer {
  padding: 10px 20px;
  border-top: 1px solid var(--el-card-border-color);
}
.el-col { margin-bottom: 16px; }
</style>
