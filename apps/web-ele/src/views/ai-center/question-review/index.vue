<template>
  <div class="p-4 question-review">
    <!-- 顶部状态栏 -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold">题目审核</h2>
      <ElButton type="primary" link @click="fetchQuestions">刷新列表</ElButton>
    </div>

    <!-- 筛选区域 -->
    <ElCard shadow="never" class="mb-4">
      <ElForm :model="filterParams" inline>
        <ElFormItem label="题目来源">
          <ElSelect 
            v-model="filterParams.source" 
            placeholder="请选择来源" 
            clearable 
            style="width: 200px;"
          >
            <ElOption
              v-for="source in sourceOptions"
              :key="source"
              :label="source"
              :value="source"
            />
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="题目类型">
          <ElSelect 
            v-model="filterParams.type" 
            placeholder="请选择类型" 
            clearable 
            style="width: 180px;"
          >
            <ElOption
              v-for="type in typeOptions"
              :key="type"
              :label="type"
              :value="type"
            />
          </ElSelect>
        </ElFormItem>
        <ElFormItem>
          <ElButton type="primary" @click="handleSearch">查询</ElButton>
          <ElButton @click="handleReset">重置</ElButton>
        </ElFormItem>
      </ElForm>
    </ElCard>

    <!-- 加载状态 -->
    <div v-if="loading" class="py-10 text-center text-gray-500">
      加载中...
    </div>

    <!-- 空状态 -->
    <div v-else-if="questionList.length === 0" class="py-10 text-center text-gray-500">
      暂无待审核题目
    </div>

    <!-- 题目卡片列表 -->
    <ElRow :gutter="16" v-else>
      <ElCol v-for="(question, index) in questionList" :key="question.id" :xs="24" :lg="12">
        <ElCard shadow="hover" class="mb-4 flex flex-col h-full">
          <template #header>
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">ID: {{ question.id }} | 来源: {{ question.source || '未知' }}</span>
              <ElTag size="small" :type="getDifficultyType(question.difficulty)">
                难度: {{ question.difficulty }}
              </ElTag>
            </div>
          </template>
          
          <div class="card-content flex-grow">
            <!-- 题干 -->
            <div class="flex gap-2 mb-2">
              <ElTag size="small" effect="dark">{{ question.type }}</ElTag>
              <p class="font-semibold text-gray-800 leading-snug">{{ question.stem }}</p>
            </div>

            <!-- 选项 -->
            <ul class="my-4 space-y-2">
              <li
                v-for="(option, idx) in question.options"
                :key="option.id"
                class="text-sm p-2 rounded transition-colors"
                :class="isCorrectAnswer(question, idx) ? 'bg-green-50 text-green-700 font-medium border border-green-200' : 'bg-gray-50 text-gray-700'"
              >
                <span class="font-bold mr-2">{{ getOptionLabel(idx) }}.</span>
                {{ option.content }}
              </li>
            </ul>

            <!-- 解析 -->
            <div class="mt-auto pt-4 border-t border-gray-100">
              <p class="text-xs font-bold text-gray-500 mb-1">解析：</p>
              <p class="text-sm text-gray-600 leading-relaxed">{{ question.explanation || '暂无解析' }}</p>
            </div>
          </div>

          <template #footer>
            <div class="flex justify-end space-x-2 pt-2">
              <ElButton type="success" plain :icon="Check" @click="handleReview(question.id, 'APPROVE')">
                通过
              </ElButton>
              <ElButton type="primary" plain :icon="Edit" @click="openEditDialog(question)">
                编辑
              </ElButton>
              <ElButton type="danger" plain :icon="Close" @click="handleReview(question.id, 'REJECT')">
                拒绝
              </ElButton>
            </div>
          </template>
        </ElCard>
      </ElCol>
    </ElRow>

    <!-- 分页控件 -->
    <div class="flex justify-center mt-6 bg-white p-4 rounded shadow-sm" v-if="totalElements > 0">
      <ElPagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="totalElements"
        :page-sizes="[5, 10, 20]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
      />
    </div>

    <!-- 编辑弹窗 (用于 MODIFY_AND_APPROVE) -->
    <ElDialog
      v-model="editDialogVisible"
      title="修改并通过"
      width="600px"
      destroy-on-close
    >
      <ElForm :model="editForm" label-position="top" v-if="editForm">
        <ElFormItem label="题干">
          <ElInput v-model="editForm.stem" type="textarea" :rows="3" />
        </ElFormItem>
        
        <ElFormItem label="选项 (每行一个)">
          <div v-for="(opt, idx) in editForm.options" :key="idx" class="flex gap-2 mb-2">
            <span class="w-6 text-center leading-8 font-bold">{{ getOptionLabel(idx) }}</span>
            <ElInput v-model="opt.content" />
          </div>
        </ElFormItem>

        <ElFormItem label="正确答案 (如 A 或 A,B)">
           <ElInput v-model="editForm.answerDisplay" placeholder="例如: A" />
        </ElFormItem>

        <ElFormItem label="解析">
          <ElInput v-model="editForm.explanation" type="textarea" :rows="3" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <span class="dialog-footer">
          <ElButton @click="editDialogVisible = false">取消</ElButton>
          <ElButton type="primary" @click="submitModifyAndApprove">修改并通过</ElButton>
        </span>
      </template>
    </ElDialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from 'vue';
import { 
  ElRow, ElCol, ElCard, ElButton, ElTag, ElPagination, ElMessage, ElDialog, 
  ElForm, ElFormItem, ElInput, ElSelect, ElOption
} from 'element-plus';
import { Check, Edit, Close } from '@element-plus/icons-vue';

// --- 类型定义 ---

interface Option {
  id?: number; 
  content: string;
}

interface Question {
  id: number;
  type: string;
  stem: string;
  difficulty: string;
  source: string;
  status: number;
  options: Option[];
  answer: string | string[];
  explanation: string;
  answerDisplay?: string; 
}

interface PageResponse {
  content: Question[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

// --- 状态管理 ---

const loading = ref(false);
const questionList = ref<Question[]>([]);
const totalElements = ref(0);

// 分页参数 (API page 从 0 开始)
const pagination = reactive({
  page: 1, 
  size: 5
});

// 新增：筛选相关的状态
const filterParams = reactive({
  source: '',
  type: ''
});
const sourceOptions = ref<string[]>([]);
const typeOptions = ref<string[]>([]);


// 编辑相关的状态
const editDialogVisible = ref(false);
const currentEditId = ref<number | null>(null);
const editForm = ref<Question | null>(null);

// --- 接口调用逻辑 ---

/**
 * 1. 获取待审核题目列表 (已更新，支持筛选)
 * GET /api/questions/pending-review
 */
const fetchQuestions = async () => {
  loading.value = true;
  try {
    const apiPage = pagination.page - 1;
    // 使用 URLSearchParams 动态构建查询字符串
    const params = new URLSearchParams({
      page: apiPage.toString(),
      size: pagination.size.toString()
    });
    if (filterParams.source) {
      params.append('source', filterParams.source);
    }
    if (filterParams.type) {
      params.append('type', filterParams.type);
    }
    
    const url = `/api/questions/pending-review?${params.toString()}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const data: PageResponse = await response.json();
    questionList.value = data.content;
    totalElements.value = data.totalElements;
  } catch (error) {
    console.error('Fetch error:', error);
    ElMessage.error('获取题目列表失败');
  } finally {
    loading.value = false;
  }
};

/**
 * 新增：获取所有题目来源
 * GET /api/question-sources
 */
const fetchSources = async () => {
  try {
    const response = await fetch('/api/question-sources');
    if (!response.ok) throw new Error('Failed to fetch sources');
    sourceOptions.value = await response.json();
  } catch (error) {
    console.error('Fetch sources error:', error);
    ElMessage.error('获取题目来源列表失败');
  }
};

/**
 * 新增：获取所有题目类型
 * GET /api/question-types
 */
const fetchTypes = async () => {
  try {
    const response = await fetch('/api/question-types');
    if (!response.ok) throw new Error('Failed to fetch types');
    typeOptions.value = await response.json();
  } catch (error) {
    console.error('Fetch types error:', error);
    ElMessage.error('获取题目类型列表失败');
  }
};


/**
 * 2. 提交审核结果
 * POST /api/questions/review
 */
const handleReview = async (
  questionId: number, 
  action: 'APPROVE' | 'REJECT' | 'MODIFY_AND_APPROVE',
  modifiedData?: any
) => {
  try {
    const payload: any = { questionId, action };
    if (action === 'MODIFY_AND_APPROVE' && modifiedData) {
      payload.questionData = modifiedData;
    }
    const response = await fetch('/api/questions/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('Action failed');
    const resData = await response.json();
    const actionText = {
      'APPROVE': '已通过',
      'REJECT': '已拒绝',
      'MODIFY_AND_APPROVE': '已修改并通过'
    }[action];
    ElMessage.success(resData.message || `题目 ${actionText}`);
    fetchQuestions();
  } catch (error) {
    console.error('Review error:', error);
    ElMessage.error('操作失败，请重试');
  }
};

// --- 编辑逻辑 (Modify & Approve) ---

const openEditDialog = (question: Question) => {
  currentEditId.value = question.id;
  const formCopy = JSON.parse(JSON.stringify(question));
  if (Array.isArray(formCopy.answer)) {
    formCopy.answerDisplay = formCopy.answer.join(',');
  } else {
    formCopy.answerDisplay = formCopy.answer;
  }
  editForm.value = formCopy;
  editDialogVisible.value = true;
};

const submitModifyAndApprove = async () => {
  if (!editForm.value || !currentEditId.value) return;
  const questionData = {
    question_type: editForm.value.type,
    content: editForm.value.stem,
    options: editForm.value.options.map((o: Option) => o.content), 
    answers: editForm.value.answerDisplay?.split(/[,，]/).map(s => s.trim().toUpperCase()) || [], 
    explanation: editForm.value.explanation,
    difficulty: Number(editForm.value.difficulty) || 1,
    knowledge_points: [] 
  };
  await handleReview(currentEditId.value, 'MODIFY_AND_APPROVE', questionData);
  editDialogVisible.value = false;
};

// --- 新增：筛选事件 ---

const handleSearch = () => {
  // 每次执行新的筛选时，都应该返回第一页
  pagination.page = 1;
  fetchQuestions();
};

const handleReset = () => {
  filterParams.source = '';
  filterParams.type = '';
  pagination.page = 1;
  fetchQuestions();
};

// --- 分页事件 ---

const handlePageChange = (newPage: number) => {
  pagination.page = newPage;
  fetchQuestions();
};

const handleSizeChange = (newSize: number) => {
  pagination.size = newSize;
  pagination.page = 1; 
  fetchQuestions();
};

// --- 辅助函数 ---

const getOptionLabel = (index: number) => String.fromCharCode(65 + index);

const isCorrectAnswer = (question: Question, index: number) => {
  const label = getOptionLabel(index);
  if (Array.isArray(question.answer)) {
    return question.answer.includes(label);
  }
  return question.answer === label;
};

const getDifficultyType = (level: string) => {
  const num = parseInt(level);
  if (num <= 2) return 'success';
  if (num === 3) return 'warning';
  return 'danger';
};

// 初始化
onMounted(() => {
  fetchQuestions();
  // 同时获取筛选选项
  fetchSources();
  fetchTypes();
});
</script>

<style scoped>
.card-content {
  min-height: 200px;
}
</style>
