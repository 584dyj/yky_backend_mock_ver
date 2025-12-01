<template>
  <div class="p-4 mock-exam-center">
    <!-- 顶部操作栏 -->
    <div class="mb-4 flex justify-between items-center">
      <h2 class="text-xl font-bold">{{ t('assessment.mockExamCenter.title') }}</h2>
      <ElButton type="primary" :icon="Plus" @click="openCreateDialog">{{
        t('assessment.mockExamCenter.create')
      }}</ElButton>
    </div>

    <!-- 加载中 -->
    <div v-if="loading" class="py-10 text-center">
      <ElIcon class="is-loading text-2xl"><Loading /></ElIcon>
      <p>{{ t('common.loading') }}</p>
    </div>

    <!-- 列表区域 -->
    <ElRow :gutter="16" v-else>
      <ElCol v-for="exam in examList" :key="exam.exam_paper_id" :xs="24" :sm="12" :lg="8">
        <ElCard shadow="hover" class="mb-4 flex flex-col h-full relative">
          <template #header>
            <div class="font-bold truncate" :title="exam.exam_name">{{ exam.exam_name }}</div>
          </template>

          <div class="text-sm text-gray-600 mb-4 h-16 overflow-hidden leading-relaxed">
            {{ exam.description || t('common.noDescription') }}
          </div>

          <div class="flex flex-wrap gap-2 mb-4">
            <ElTag :type="exam.status === 1 ? 'success' : 'info'">
              {{ t(exam.status === 1 ? 'assessment.mockExamCenter.status.published' : 'assessment.mockExamCenter.status.draft') }}
            </ElTag>
            <ElTag type="warning" plain>
              {{ t('assessment.mockExamCenter.totalScore') }}: {{ exam.total_score }}
            </ElTag>
            <ElTag type="info" plain>
              {{ t('assessment.mockExamCenter.questionCount') }}: {{ exam.question_count }}
            </ElTag>
            <ElTag type="danger" plain v-if="exam.duration">
              {{ t('assessment.mockExamCenter.duration') }}: {{ exam.duration
              }}{{ t('assessment.mockExamCenter.minutes') }}
            </ElTag>
          </div>

          <div class="text-xs text-gray-400 mb-4">
            <div>{{ t('assessment.mockExamCenter.createdAt') }}: {{ formatDate(exam.created_at) }}</div>
            <div v-if="exam.start_time">
              {{ t('assessment.mockExamCenter.opensAt') }}: {{ formatDate(exam.start_time) }}
            </div>
          </div>

          <!-- 底部操作按钮 -->
          <div
            class="card-footer flex justify-between items-center pt-4 border-t mt-auto bg-gray-50 -mx-5 -mb-5 px-4 py-2"
          >
            <ElTooltip :content="t('assessment.mockExamCenter.tooltip.preview')">
              <ElButton circle size="small" :icon="View" @click="viewDetail(exam)" />
            </ElTooltip>

            <ElTooltip :content="t('assessment.mockExamCenter.tooltip.edit')">
              <ElButton
                circle
                size="small"
                type="primary"
                plain
                :icon="EditPen"
                @click="openEditDialog(exam)"
              />
            </ElTooltip>

            <ElTooltip
              :content="t(exam.status === 1 ? 'assessment.mockExamCenter.tooltip.unpublish' : 'assessment.mockExamCenter.tooltip.publish')"
            >
              <ElButton
                circle
                size="small"
                :type="exam.status === 1 ? 'warning' : 'success'"
                :icon="exam.status === 1 ? Download : Upload"
                @click="
                  exam.status === 1 ? handleUnpublish(exam) : openPublishDialog(exam)
                "
              />
            </ElTooltip>

            <ElTooltip :content="t('assessment.mockExamCenter.tooltip.delete')">
              <ElButton
                circle
                size="small"
                type="danger"
                plain
                :icon="Delete"
                @click="handleDelete(exam)"
              />
            </ElTooltip>
          </div>
        </ElCard>
      </ElCol>
    </ElRow>

    <!-- 1. 创建模考弹窗 -->
    <ElDialog
      v-model="dialogs.create"
      :title="t('assessment.mockExamCenter.createDialogTitle')"
      width="500px"
    >
      <ElForm :model="forms.create" label-width="120px">
        <ElFormItem :label="t('assessment.mockExamCenter.form.name')" required>
          <ElInput
            v-model="forms.create.exam_name"
            :placeholder="t('assessment.mockExamCenter.form.namePlaceholder')"
          />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.a1Count')">
          <ElInputNumber v-model="forms.create.a1_count" :min="0" />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.a2Count')">
          <ElInputNumber v-model="forms.create.a2_count" :min="0" />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.a3a4Count')">
          <ElInputNumber v-model="forms.create.a3a4_count" :min="0" />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.b1Count')">
          <ElInputNumber v-model="forms.create.b1_count" :min="0" />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.totalScore')">
          <ElInputNumber v-model="forms.create.total_score" :min="0" :step="10" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogs.create = false">{{ t('common.cancel') }}</ElButton>
        <ElButton type="primary" @click="submitCreate" :loading="submitting">{{
          t('common.generate')
        }}</ElButton>
      </template>
    </ElDialog>

    <!-- 2. 编辑配置弹窗 -->
    <ElDialog
      v-model="dialogs.edit"
      :title="t('assessment.mockExamCenter.editDialogTitle')"
      width="500px"
    >
      <ElForm :model="forms.edit" label-width="100px">
        <ElFormItem :label="t('assessment.mockExamCenter.form.name')">
          <ElInput v-model="forms.edit.exam_paper_name" />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.description')">
          <ElInput v-model="forms.edit.description" type="textarea" />
        </ElFormItem>
        <ElFormItem :label="t('assessment.mockExamCenter.form.duration')">
          <ElInputNumber v-model="forms.edit.duration" :min="1" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogs.edit = false">{{ t('common.cancel') }}</ElButton>
        <ElButton type="primary" @click="submitEdit" :loading="submitting">{{
          t('common.save')
        }}</ElButton>
      </template>
    </ElDialog>

    <!-- 3. 发布试卷弹窗 -->
    <ElDialog
      v-model="dialogs.publish"
      :title="t('assessment.mockExamCenter.publishDialogTitle')"
      width="550px"
    >
      <ElForm :model="forms.publish" label-width="100px">
        <ElAlert
          :title="t('assessment.mockExamCenter.publishWarning')"
          type="info"
          :closable="false"
          class="mb-4"
        />

        <ElFormItem :label="t('assessment.mockExamCenter.form.examDuration')" required>
          <ElInputNumber v-model="forms.publish.duration" :min="1" />
          <span class="ml-2">{{ t('assessment.mockExamCenter.minutes') }}</span>
        </ElFormItem>

        <ElFormItem :label="t('assessment.mockExamCenter.form.startTime')" required>
          <ElDatePicker
            v-model="forms.publish.start_time"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            :placeholder="t('assessment.mockExamCenter.form.startTimePlaceholder')"
          />
        </ElFormItem>

        <ElFormItem :label="t('assessment.mockExamCenter.form.endTime')" required>
          <ElDatePicker
            v-model="forms.publish.end_time"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            :placeholder="t('assessment.mockExamCenter.form.endTimePlaceholder')"
          />
        </ElFormItem>

        <ElFormItem :label="t('assessment.mockExamCenter.form.studentIds')">
          <ElInput
            v-model="forms.publish.studentIdsStr"
            :placeholder="t('assessment.mockExamCenter.form.studentIdsPlaceholder')"
          />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogs.publish = false">{{ t('common.cancel') }}</ElButton>
        <ElButton type="success" @click="submitPublish" :loading="submitting">{{
          t('assessment.mockExamCenter.confirmPublish')
        }}</ElButton>
      </template>
    </ElDialog>

    <!-- 4. 详情预览抽屉 -->
    <ElDrawer
      v-model="dialogs.preview"
      :title="t('assessment.mockExamCenter.previewDrawerTitle')"
      size="50%"
    >
      <div v-if="previewData" class="space-y-6">
        <div v-for="(section, key) in questionSections" :key="key">
          <h3
            v-if="previewData[key]?.length"
            class="text-lg font-bold border-b pb-2 mb-3 bg-gray-100 p-2 rounded"
          >
            {{ t('assessment.mockExamCenter.questionCountLabel', { label: section.label, count: previewData[key].length }) }}
          </h3>

          <div
            v-for="(q, idx) in previewData[key]"
            :key="q.id"
            class="mb-4 p-3 border rounded hover:shadow-sm"
          >
            <div class="flex gap-2">
              <span class="font-bold text-gray-500">{{ idx + 1 }}.</span>
              <div class="flex-1">
                <p class="font-medium mb-2">{{ q.stem }}</p>
                <!-- 题目子项 (针对 A3/A4, B1) -->
                <div
                  v-if="q.children && q.children.length"
                  class="pl-4 mt-2 border-l-2 border-blue-100"
                >
                  <div v-for="(child, cIdx) in q.children" :key="child.id" class="mb-3">
                    <p class="text-sm">
                      <span class="font-bold">({{ cIdx + 1 }})</span> {{ child.stem }}
                    </p>
                    <p class="text-xs text-green-600 mt-1">
                      {{ t('assessment.mockExamCenter.answerLabel') }}: {{ child.answer }}
                    </p>
                  </div>
                </div>
                <!-- 普通选项 -->
                <div v-else-if="q.options">
                  <div
                    v-for="opt in q.options"
                    :key="opt.id"
                    class="text-sm py-1"
                    :class="opt.correct ? 'text-green-600 font-bold' : 'text-gray-600'"
                  >
                    {{ opt.content }}
                  </div>
                </div>
                <div class="mt-2 text-xs text-gray-400 bg-gray-50 p-2 rounded">
                  <span class="font-bold"
                    >{{ t('assessment.mockExamCenter.explanationLabel') }}:</span
                  >
                  {{ q.explanation || t('common.notAvailable') }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-10">{{ t('common.loading') }}</div>
    </ElDrawer>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, computed } from 'vue';
import {
  ElRow,
  ElCol,
  ElCard,
  ElButton,
  ElTag,
  ElIcon,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElDatePicker,
  ElDrawer,
  ElTooltip,
  ElMessageBox,
  ElMessage,
  ElAlert,
} from 'element-plus';
import { Plus, EditPen, Upload, Download, Delete, View, Loading } from '@element-plus/icons-vue';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

// --- 类型定义 ---

interface MockExam {
  exam_paper_id: number;
  exam_name: string;
  status: 0 | 1; // 0=草稿, 1=已发布
  question_count: number;
  total_score: number;
  duration?: number;
  start_time?: string;
  end_time?: string;
  description?: string;
  created_at: string;
}

// --- 状态管理 ---

const loading = ref(false);
const submitting = ref(false);
const examList = ref<MockExam[]>([]);
const previewData = ref<any>(null);

const dialogs = reactive({
  create: false,
  edit: false,
  publish: false,
  preview: false,
});

const currentExamId = ref<number | null>(null);

// 表单数据对象
const forms = reactive({
  create: {
    exam_name: '',
    a1_count: 2,
    a2_count: 2,
    a3a4_count: 1,
    b1_count: 1,
    total_score: 600,
  },
  edit: {
    exam_paper_name: '',
    description: '',
    duration: 120,
  },
  publish: {
    duration: 120,
    start_time: '',
    end_time: '',
    studentIdsStr: '', // 辅助字段，提交时转数组
  },
});

// 预览时的结构映射
const questionSections = computed(() => ({
  a1Questions: { label: t('assessment.mockExamCenter.questionTypes.a1') },
  a2Questions: { label: t('assessment.mockExamCenter.questionTypes.a2') },
  a3A4Questions: { label: t('assessment.mockExamCenter.questionTypes.a3a4') },
  btypeQuestions: { label: t('assessment.mockExamCenter.questionTypes.b1') },
  xtypeQuestions: { label: t('assessment.mockExamCenter.questionTypes.x') },
}));

// --- API 交互 ---

// 1. 获取列表
const fetchExams = async () => {
  loading.value = true;
  try {
    const res = await fetch('/api/admin/mockExams');
    const json = await res.json();
    if (json.code === 200) {
      examList.value = json.data;
    } else {
      ElMessage.error(json.message || t('assessment.mockExamCenter.fetchFailed'));
    }
  } catch (e) {
    ElMessage.error(t('common.networkError'));
  } finally {
    loading.value = false;
  }
};

// 2. 生成试卷
const openCreateDialog = () => {
  // 重置表单
  forms.create = {
    exam_name: '',
    a1_count: 2,
    a2_count: 2,
    a3a4_count: 1,
    b1_count: 1,
    total_score: 600,
  };
  dialogs.create = true;
};

const submitCreate = async () => {
  if (!forms.create.exam_name)
    return ElMessage.warning(t('assessment.mockExamCenter.validation.nameRequired'));
  submitting.value = true;
  try {
    const res = await fetch('/api/admin/mockExams/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(forms.create),
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success(t('assessment.mockExamCenter.createSuccess'));
      dialogs.create = false;
      fetchExams();
    } else {
      ElMessage.error(json.message);
    }
  } catch (e) {
    ElMessage.error(t('common.requestFailed'));
  } finally {
    submitting.value = false;
  }
};

// 3. 详情预览
const viewDetail = async (exam: MockExam) => {
  dialogs.preview = true;
  previewData.value = null; // 清空旧数据
  try {
    const res = await fetch(`/api/admin/mockExams/${exam.exam_paper_id}/detail`);
    const json = await res.json();
    if (json.code === 200) {
      previewData.value = json.data;
    } else {
      ElMessage.error(json.message);
    }
  } catch (e) {
    ElMessage.error(t('assessment.mockExamCenter.loadDetailFailed'));
  }
};

// 4. 编辑配置
const openEditDialog = (exam: MockExam) => {
  currentExamId.value = exam.exam_paper_id;
  forms.edit.exam_paper_name = exam.exam_name;
  forms.edit.description = exam.description || '';
  forms.edit.duration = exam.duration || 120;
  dialogs.edit = true;
};

const submitEdit = async () => {
  if (!currentExamId.value) return;
  submitting.value = true;
  try {
    const res = await fetch(`/api/admin/mockExams/${currentExamId.value}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(forms.edit),
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success(t('common.updateSuccess'));
      dialogs.edit = false;
      fetchExams();
    } else {
      ElMessage.error(json.message);
    }
  } finally {
    submitting.value = false;
  }
};

// 5. 发布试卷
const openPublishDialog = (exam: MockExam) => {
  currentExamId.value = exam.exam_paper_id;
  // 预填默认值或已有值
  forms.publish.duration = exam.duration || 120;
  forms.publish.start_time = '';
  forms.publish.end_time = '';
  forms.publish.studentIdsStr = '';
  dialogs.publish = true;
};

const submitPublish = async () => {
  if (!currentExamId.value) return;
  if (!forms.publish.start_time || !forms.publish.end_time) {
    return ElMessage.warning(t('assessment.mockExamCenter.validation.timeRequired'));
  }

  submitting.value = true;
  // 处理 student_ids
  const studentIds = forms.publish.studentIdsStr
    ? forms.publish.studentIdsStr
        .split(/[,，]/)
        .map((id) => Number(id.trim()))
        .filter((n) => !isNaN(n))
    : []; // 空数组代表公开

  const payload = {
    duration: forms.publish.duration,
    start_time: forms.publish.start_time,
    end_time: forms.publish.end_time,
    student_ids: studentIds.length > 0 ? studentIds : null,
  };

  try {
    const res = await fetch(`/api/admin/mockExams/${currentExamId.value}/publish`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success(t('assessment.mockExamCenter.publishSuccess'));
      dialogs.publish = false;
      fetchExams();
    } else {
      ElMessage.error(json.message);
    }
  } finally {
    submitting.value = false;
  }
};

// 6. 下线试卷
const handleUnpublish = async (exam: MockExam) => {
  try {
    await ElMessageBox.confirm(
      t('assessment.mockExamCenter.confirmUnpublish', { name: exam.exam_name }),
      t('common.warning'),
      {
        type: 'warning',
        confirmButtonText: t('common.confirm'),
        cancelButtonText: t('common.cancel'),
      },
    );

    const res = await fetch(`/api/admin/mockExams/${exam.exam_paper_id}/unpublish`, {
      method: 'PUT',
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success(t('assessment.mockExamCenter.unpublishSuccess'));
      fetchExams();
    } else {
      ElMessage.error(json.message);
    }
  } catch (e) {
    // cancelled
  }
};

// 7. 删除试卷
const handleDelete = async (exam: MockExam) => {
  try {
    await ElMessageBox.confirm(
      t('assessment.mockExamCenter.confirmDelete', { name: exam.exam_name }),
      t('assessment.mockExamCenter.danger'),
      {
        type: 'error',
        confirmButtonText: t('common.delete'),
        cancelButtonText: t('common.cancel'),
      },
    );

    const res = await fetch(`/api/admin/mockExams/${exam.exam_paper_id}`, { method: 'DELETE' });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success(t('common.deleteSuccess'));
      fetchExams();
    } else {
      ElMessage.error(json.message);
    }
  } catch (e) {
    // cancelled
  }
};

// 辅助函数
const formatDate = (dateStr?: string) => {
  if (!dateStr) return '-';
  return dateStr.replace('T', ' '); // 简单处理 ISO 格式
};

onMounted(() => {
  fetchExams();
});
</script>

<style scoped>
.card-footer {
  /* 确保按钮栏在卡片底部 */
  margin-top: auto;
}
</style>
