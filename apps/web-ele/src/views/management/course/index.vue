<template>
  <div class="p-4 course-management">
    <!-- 顶部操作区 -->
    <div class="flex items-center justify-between mb-4">
      <div></div>
      <ElButton type="primary" :icon="Plus" @click="handleAdd">{{
        t('management.course.add')
      }}</ElButton>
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
              />
            </div>
          </template>
          <div>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold">{{ course.title }}</h3>
              <ElTag :type="course.status === 'published' ? 'success' : 'info'">
                {{ t('management.course.status.' + course.status) }}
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
                {{ t('management.course.publish') }}
              </ElButton>
              <ElButton
                v-if="course.status === 'published'"
                type="warning"
                size="small"
                plain
                @click="handleStatusChange(course)"
              >
                {{ t('management.course.unpublish') }}
              </ElButton>
              <div class="flex items-center gap-4">
                <ElLink type="primary" @click="handleEdit(course)">{{
                  t('management.course.editInfo')
                }}</ElLink>
                <ElLink type="danger" @click="handleDelete(course.id)">{{
                  t('management.course.delete')
                }}</ElLink>
              </div>
            </div>
          </template>
        </ElCard>
      </ElCol>
    </ElRow>

    <!-- 添加/编辑课程的对话框 -->
    <ElDialog
      v-model="dialogVisible"
      :title="t(dialogMode === 'add' ? 'management.course.add' : 'management.course.edit')"
      width="500px"
      @close="handleCancel"
    >
      <ElForm ref="formRef" :model="courseForm" :rules="formRules" label-width="100px">
        <ElFormItem :label="t('management.course.titleLabel')" prop="title">
          <ElInput
            v-model="courseForm.title"
            :placeholder="t('management.course.titlePlaceholder')"
          />
        </ElFormItem>
        <ElFormItem :label="t('management.course.descriptionLabel')" prop="description">
          <ElInput
            v-model="courseForm.description"
            type="textarea"
            :rows="3"
            :placeholder="t('management.course.descriptionPlaceholder')"
          />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <span class="dialog-footer">
          <ElButton @click="handleCancel">{{ t('common.cancel') }}</ElButton>
          <ElButton type="primary" @click="handleConfirm">{{ t('common.confirm') }}</ElButton>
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
import { ref, reactive, computed } from 'vue';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

// --- 改造点 3: 更新数据接口和模拟数据 ---
interface Course {
  id: number;
  title: string;
  description: string;
  status: 'published' | 'unpublished';
  coverImage: string; // 添加封面图属性
}

const mockCourses = ref<Course[]>([
  {
    id: 1,
    title: t('management.course.mockData.title1'),
    description: t('management.course.mockData.desc1'),
    status: 'published',
    coverImage: '大纲对齐.png',
  },
  {
    id: 2,
    title: t('management.course.mockData.title2'),
    description: t('management.course.mockData.desc2'),
    status: 'published',
    coverImage: '风险预警.png',
  },
  {
    id: 3,
    title: t('management.course.mockData.title3'),
    description: t('management.course.mockData.desc3'),
    status: 'unpublished',
    coverImage: '教师管理.png',
  },
  {
    id: 4,
    title: t('management.course.mockData.title4'),
    description: t('management.course.mockData.desc4'),
    status: 'published',
    coverImage: '考试管理.png',
  },
  {
    id: 5,
    title: t('management.course.mockData.title5'),
    description: t('management.course.mockData.desc5'),
    status: 'unpublished',
    coverImage: '课程管理.png',
  },
  {
    id: 6,
    title: t('management.course.mockData.title6'),
    description: t('management.course.mockData.desc6'),
    status: 'unpublished',
    coverImage: '日常练习.png',
  },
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

const formRules = computed((): FormRules => {
  return {
    title: [
      {
        required: true,
        message: t('management.course.validation.titleRequired'),
        trigger: 'blur',
      },
    ],
    description: [
      {
        required: true,
        message: t('management.course.validation.descriptionRequired'),
        trigger: 'blur',
      },
    ],
  };
});

// --- CRUD 函数 ---

const handleStatusChange = (course: Course) => {
  const actionText = t(
    course.status === 'published' ? 'management.course.unpublish' : 'management.course.publish',
  );
  ElMessageBox.confirm(
    t('management.course.confirmStatusChange', { action: actionText, title: course.title }),
    t('management.course.confirmStatusChangeTitle'),
    {
      confirmButtonText: t('common.confirm'),
      cancelButtonText: t('common.cancel'),
      type: 'warning',
    },
  )
    .then(() => {
      const targetCourse = mockCourses.value.find((c) => c.id === course.id);
      if (targetCourse) {
        targetCourse.status =
          targetCourse.status === 'published' ? 'unpublished' : 'published';
        ElMessage({
          type: 'success',
          message: t('management.course.statusChangeSuccess', { action: actionText }),
        });
      }
    })
    .catch(() => {});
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
  ElMessageBox.confirm(t('management.course.confirmDelete'), t('common.warning'), {
    confirmButtonText: t('common.confirm'),
    cancelButtonText: t('common.cancel'),
    type: 'warning',
  })
    .then(() => {
      mockCourses.value = mockCourses.value.filter((c) => c.id !== id);
      ElMessage({ type: 'success', message: t('management.course.deleteSuccess') });
    })
    .catch(() => {});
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
        ElMessage.success(t('management.course.addSuccess'));
      } else {
        const index = mockCourses.value.findIndex((c) => c.id === courseForm.id);
        if (index !== -1) {
          mockCourses.value[index] = { ...mockCourses.value[index], ...courseForm } as Course;
        }
        ElMessage.success(t('management.course.updateSuccess'));
      }
      dialogVisible.value = false;
    } else {
      ElMessage.error(t('management.course.formError'));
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
.el-col {
  margin-bottom: 16px;
}
</style>
