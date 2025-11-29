<template>
  <div class="p-4 mock-exam-center">
    <!-- 顶部操作栏 -->
    <div class="mb-4 flex justify-between items-center">
      <h2 class="text-xl font-bold">模拟卷管理</h2>
      <ElButton type="primary" :icon="Plus" @click="openCreateDialog">创建新模考</ElButton>
    </div>

    <!-- 加载中 -->
    <div v-if="loading" class="py-10 text-center">
      <ElIcon class="is-loading text-2xl"><Loading /></ElIcon>
    </div>

    <!-- 列表区域 -->
    <ElRow :gutter="16" v-else>
      <ElCol v-for="exam in examList" :key="exam.exam_paper_id" :xs="24" :sm="12" :lg="8">
        <ElCard shadow="hover" class="mb-4 flex flex-col h-full relative">
          <template #header>
            <div class="font-bold truncate" :title="exam.exam_name">{{ exam.exam_name }}</div>
          </template>
          
          <div class="text-sm text-gray-600 mb-4 h-16 overflow-hidden leading-relaxed">
            {{ exam.description || '暂无描述' }}
          </div>
          
          <div class="flex flex-wrap gap-2 mb-4">
            <ElTag :type="exam.status === 1 ? 'success' : 'info'">
              {{ exam.status === 1 ? '已发布' : '草稿' }}
            </ElTag>
            <ElTag type="warning" plain>总分: {{ exam.total_score }}</ElTag>
            <ElTag type="info" plain>题数: {{ exam.question_count }}</ElTag>
            <ElTag type="danger" plain v-if="exam.duration">时长: {{ exam.duration }}分</ElTag>
          </div>

          <div class="text-xs text-gray-400 mb-4">
            <div>创建于: {{ formatDate(exam.created_at) }}</div>
            <div v-if="exam.start_time">开放: {{ formatDate(exam.start_time) }}</div>
          </div>

          <!-- 底部操作按钮 -->
          <div class="card-footer flex justify-between items-center pt-4 border-t mt-auto bg-gray-50 -mx-5 -mb-5 px-4 py-2">
             <ElTooltip content="预览试卷详情">
              <ElButton circle size="small" :icon="View" @click="viewDetail(exam)" />
            </ElTooltip>
            
            <ElTooltip content="编辑配置">
              <ElButton circle size="small" type="primary" plain :icon="EditPen" @click="openEditDialog(exam)" />
            </ElTooltip>

            <ElTooltip :content="exam.status === 1 ? '下线试卷' : '发布试卷'">
              <ElButton 
                circle 
                size="small" 
                :type="exam.status === 1 ? 'warning' : 'success'" 
                :icon="exam.status === 1 ? Download : Upload" 
                @click="exam.status === 1 ? handleUnpublish(exam) : openPublishDialog(exam)" 
              />
            </ElTooltip>

            <ElTooltip content="删除试卷">
              <ElButton circle size="small" type="danger" plain :icon="Delete" @click="handleDelete(exam)" />
            </ElTooltip>
          </div>
        </ElCard>
      </ElCol>
    </ElRow>

    <!-- 1. 创建模考弹窗 -->
    <ElDialog v-model="dialogs.create" title="生成新模拟卷" width="500px">
      <ElForm :model="forms.create" label-width="120px">
        <ElFormItem label="试卷名称" required>
          <ElInput v-model="forms.create.exam_name" placeholder="请输入名称" />
        </ElFormItem>
        <ElFormItem label="A1型题数量">
          <ElInputNumber v-model="forms.create.a1_count" :min="0" />
        </ElFormItem>
        <ElFormItem label="A2型题数量">
          <ElInputNumber v-model="forms.create.a2_count" :min="0" />
        </ElFormItem>
        <ElFormItem label="A3/A4型题组">
          <ElInputNumber v-model="forms.create.a3a4_count" :min="0" />
        </ElFormItem>
        <ElFormItem label="B1型题组数量">
          <ElInputNumber v-model="forms.create.b1_count" :min="0" />
        </ElFormItem>
        <ElFormItem label="试卷总分">
          <ElInputNumber v-model="forms.create.total_score" :min="0" :step="10" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogs.create = false">取消</ElButton>
        <ElButton type="primary" @click="submitCreate" :loading="submitting">生成</ElButton>
      </template>
    </ElDialog>

    <!-- 2. 编辑配置弹窗 -->
    <ElDialog v-model="dialogs.edit" title="编辑试卷配置" width="500px">
      <ElForm :model="forms.edit" label-width="100px">
        <ElFormItem label="试卷名称">
          <ElInput v-model="forms.edit.exam_paper_name" />
        </ElFormItem>
        <ElFormItem label="描述">
          <ElInput v-model="forms.edit.description" type="textarea" />
        </ElFormItem>
        <ElFormItem label="时长(分钟)">
          <ElInputNumber v-model="forms.edit.duration" :min="1" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogs.edit = false">取消</ElButton>
        <ElButton type="primary" @click="submitEdit" :loading="submitting">保存</ElButton>
      </template>
    </ElDialog>

    <!-- 3. 发布试卷弹窗 -->
    <ElDialog v-model="dialogs.publish" title="发布试卷" width="550px">
      <ElForm :model="forms.publish" label-width="100px">
        <ElAlert title="发布后学生即可见，请确认时间范围。" type="info" :closable="false" class="mb-4" />
        
        <ElFormItem label="考试时长" required>
          <ElInputNumber v-model="forms.publish.duration" :min="1" /> <span class="ml-2">分钟</span>
        </ElFormItem>
        
        <ElFormItem label="开始时间" required>
          <ElDatePicker v-model="forms.publish.start_time" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" placeholder="选择开始时间" />
        </ElFormItem>
        
        <ElFormItem label="结束时间" required>
          <ElDatePicker v-model="forms.publish.end_time" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" placeholder="选择结束时间" />
        </ElFormItem>

        <ElFormItem label="指定学生ID">
           <ElInput v-model="forms.publish.studentIdsStr" placeholder="逗号分隔，留空则全员可见" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogs.publish = false">取消</ElButton>
        <ElButton type="success" @click="submitPublish" :loading="submitting">确认发布</ElButton>
      </template>
    </ElDialog>

    <!-- 4. 详情预览抽屉 -->
    <ElDrawer v-model="dialogs.preview" title="试卷详情预览" size="50%">
      <div v-if="previewData" class="space-y-6">
        <div v-for="(section, key) in questionSections" :key="key">
          <h3 v-if="previewData[key]?.length" class="text-lg font-bold border-b pb-2 mb-3 bg-gray-100 p-2 rounded">
            {{ section.label }} ({{ previewData[key].length }}题)
          </h3>
          
          <div v-for="(q, idx) in previewData[key]" :key="q.id" class="mb-4 p-3 border rounded hover:shadow-sm">
             <div class="flex gap-2">
               <span class="font-bold text-gray-500">{{ idx + 1 }}.</span>
               <div class="flex-1">
                 <p class="font-medium mb-2">{{ q.stem }}</p>
                 <!-- 题目子项 (针对 A3/A4, B1) -->
                 <div v-if="q.children && q.children.length" class="pl-4 mt-2 border-l-2 border-blue-100">
                    <div v-for="(child, cIdx) in q.children" :key="child.id" class="mb-3">
                      <p class="text-sm"><span class="font-bold">({{ cIdx + 1 }})</span> {{ child.stem }}</p>
                      <p class="text-xs text-green-600 mt-1">答案: {{ child.answer }}</p>
                    </div>
                 </div>
                 <!-- 普通选项 -->
                 <div v-else-if="q.options">
                   <div v-for="opt in q.options" :key="opt.id" 
                        class="text-sm py-1" 
                        :class="opt.correct ? 'text-green-600 font-bold' : 'text-gray-600'">
                     {{ opt.content }}
                   </div>
                 </div>
                 <div class="mt-2 text-xs text-gray-400 bg-gray-50 p-2 rounded">
                   <span class="font-bold">解析:</span> {{ q.explanation || '暂无' }}
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-10">加载中...</div>
    </ElDrawer>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from 'vue';
import {
  ElRow, ElCol, ElCard, ElButton, ElTag, ElIcon, ElDialog, ElForm, ElFormItem, ElInput, ElInputNumber, ElDatePicker,
  ElDrawer, ElTooltip, ElMessageBox, ElMessage, ElAlert
} from 'element-plus';
import { Plus, EditPen, Upload, Download, Delete, View, Loading } from '@element-plus/icons-vue';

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
  preview: false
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
    total_score: 600
  },
  edit: {
    exam_paper_name: '',
    description: '',
    duration: 120
  },
  publish: {
    duration: 120,
    start_time: '',
    end_time: '',
    studentIdsStr: '' // 辅助字段，提交时转数组
  }
});

// 预览时的结构映射
const questionSections = {
  a1Questions: { label: 'A1 型题' },
  a2Questions: { label: 'A2 型题' },
  a3A4Questions: { label: 'A3/A4 型题' },
  btypeQuestions: { label: 'B1 型题' },
  xtypeQuestions: { label: 'X 型题' }
};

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
      ElMessage.error(json.message || '获取列表失败');
    }
  } catch (e) {
    ElMessage.error('网络错误');
  } finally {
    loading.value = false;
  }
};

// 2. 生成试卷
const openCreateDialog = () => {
  // 重置表单
  forms.create = { exam_name: '', a1_count: 2, a2_count: 2, a3a4_count: 1, b1_count: 1, total_score: 600 };
  dialogs.create = true;
};

const submitCreate = async () => {
  if (!forms.create.exam_name) return ElMessage.warning('请输入名称');
  submitting.value = true;
  try {
    const res = await fetch('/api/admin/mockExams/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(forms.create)
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success('生成成功');
      dialogs.create = false;
      fetchExams();
    } else {
      ElMessage.error(json.message);
    }
  } catch (e) {
    ElMessage.error('请求失败');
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
    ElMessage.error('加载详情失败');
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
      body: JSON.stringify(forms.edit)
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success('更新成功');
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
    return ElMessage.warning('请选择起止时间');
  }

  submitting.value = true;
  // 处理 student_ids
  const studentIds = forms.publish.studentIdsStr
    ? forms.publish.studentIdsStr.split(/[,，]/).map(id => Number(id.trim())).filter(n => !isNaN(n))
    : []; // 空数组代表公开

  const payload = {
    duration: forms.publish.duration,
    start_time: forms.publish.start_time,
    end_time: forms.publish.end_time,
    student_ids: studentIds.length > 0 ? studentIds : null
  };

  try {
    const res = await fetch(`/api/admin/mockExams/${currentExamId.value}/publish`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success('发布成功');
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
    await ElMessageBox.confirm(`确定要下线 "${exam.exam_name}" 吗？下线后考生将无法访问。`, '警告', {
      type: 'warning'
    });
    
    const res = await fetch(`/api/admin/mockExams/${exam.exam_paper_id}/unpublish`, { method: 'PUT' });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success('已下线');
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
    await ElMessageBox.confirm(`确定要删除 "${exam.exam_name}" 吗？此操作不可恢复。`, '危险', {
      type: 'error',
      confirmButtonText: '删除',
      confirmButtonClass: 'el-button--danger'
    });
    
    const res = await fetch(`/api/admin/mockExams/${exam.exam_paper_id}`, { method: 'DELETE' });
    const json = await res.json();
    if (json.code === 200) {
      ElMessage.success('删除成功');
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
