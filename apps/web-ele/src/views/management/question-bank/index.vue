<template>
  <div class="p-4 question-bank">
    <div class="flex items-center justify-between mb-4">
    </div>
    <div class="bg-white p-4 rounded">
      <div class="flex items-center justify-between mb-4">
        <!-- 搜索框 -->
        <ElInput v-model="searchQuery" placeholder="搜索教材名称..." class="w-64" clearable>
          <template #append>
            <ElButton :icon="Search" />
          </template>
        </ElInput>

        <div class="flex space-x-2">
          <!-- 修改点：使用 ElUpload 包裹按钮，实现文件上传 -->
          <ElUpload
            action="#"
            :http-request="handleUpload"
            :show-file-list="false"
            accept=".pdf"
          >
            <ElButton type="primary">生成题库</ElButton>
          </ElUpload>
          
          <ElButton @click="smartTagging">智能打标签</ElButton>
        </div>
      </div>

      <!-- 表格区域 -->
      <ElTable
        :data="tableData"
        :style="{ width: '100%' }"
        row-key="id"
        border
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      >
        <ElTableColumn prop="name" label="教材" />
        <ElTableColumn prop="createDate" label="生成日期" width="300" align="center" />
        <ElTableColumn prop="status" label="进度" width="320" align="center">
          <template #default="{ row }">
            <ElTag v-if="row.status" :type="getStatusType(row.status)">
              {{ row.status }}
            </ElTag>
          </template>
        </ElTableColumn>
      </ElTable>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { 
  ElTable, ElTableColumn, ElInput, ElButton, ElTag, 
  ElUpload, ElMessage 
} from 'element-plus';
import type { UploadRequestOptions } from 'element-plus';
import { Search } from '@element-plus/icons-vue';

// 定义表格数据接口
interface TableDataItem {
  id: number;
  name: string;
  status: string;
  createDate: string;
  children?: TableDataItem[];
  hasChildren?: boolean;
}

const searchQuery = ref('');

// 模拟数据
const tableData = ref<TableDataItem[]>([
  {
    id: 1,
    name: '基础医学概论（第九版）',
    status: '生成中',
    createDate: '2025-10-28 10:00',
    hasChildren: true,
    children: [
      { id: 11, name: '第一章：绪论', status: '已完成', createDate: '2025-10-28 10:05' },
    ],
  },
  {
    id: 2,
    name: '内科学（第十版）',
    status: '已完成',
    createDate: '2025-09-15 14:30',
    hasChildren: true,
    children: [],
  },
]);

// 状态对应的 Tag 颜色
const getStatusType = (status: string) => {
  switch (status) {
    case '生成中': return 'primary';
    case '已完成': return 'success';
    case '等待中': return 'info';
    case '失败': return 'danger';
    default: return 'info';
  }
};

/**
 * 处理文件上传逻辑
 * 对应接口: POST /api/dify/generate-from-pdf
 */
const handleUpload = async (options: UploadRequestOptions) => {
  const { file } = options;
  
  // 1. 构造 FormData
  const formData = new FormData();
  formData.append('file', file);

  try {
    // 2. 发起请求
    const response = await fetch('/api/dify/generate-from-pdf', {
      method: 'POST',
      body: formData,
    });

    // 3. 根据文档处理响应
    if (response.status === 202) {
      // 成功 (202 Accepted)
      ElMessage.success('文件已上传，题目正在后台生成中，请稍后查看！');
      
      // 可选：在表格中临时插入一条“生成中”的数据，提升用户体验
      addNewTempRow(file.name);
      
    } else if (response.status === 400) {
      // 失败 (400 Bad Request)
      const errorText = await response.text();
      ElMessage.error(`上传失败: ${errorText || '文件不能为空'}`);
    } else {
      // 其他错误
      ElMessage.error(`请求失败，状态码: ${response.status}`);
    }
  } catch (error) {
    console.error('上传出错:', error);
    ElMessage.error('网络请求出错，请检查服务器连接');
  }
};

// 辅助函数：在表格顶部添加一条临时的“生成中”数据
const addNewTempRow = (fileName: string) => {
  const newRow: TableDataItem = {
    id: Date.now(), // 临时ID
    name: fileName.replace('.pdf', ''), // 去除后缀作为教材名
    status: '生成中',
    createDate: new Date().toLocaleString(),
    hasChildren: false
  };
  tableData.value.unshift(newRow);
};

const smartTagging = () => {
  console.log('点击智能打标签');
};
</script>

<style scoped>
/* 保持原有样式 */
</style>
