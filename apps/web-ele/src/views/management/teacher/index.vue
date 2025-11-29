<template>
  <div class="p-4 teacher-management">
    <div class="flex items-center justify-between mb-4">
    </div>

    <div class="bg-white p-4 rounded">
      <div class="flex items-center justify-between mb-4">
        <ElInput v-model="searchQuery" placeholder="按姓名或教工号搜索" class="w-64" clearable>
          <template #append>
            <ElButton :icon="Search" />
          </template>
        </ElInput>
        <ElButton type="primary" :icon="Plus" @click="addTeacher">添加教师</ElButton>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="name" label="姓名" width="100" />
        <ElTableColumn prop="teacherId" label="教工号" width="120" />
        <ElTableColumn prop="gender" label="性别" width="80" />
        <ElTableColumn prop="school" label="学校" />
        <ElTableColumn prop="department" label="所在单位" />
        <ElTableColumn prop="title" label="职称" />
        <ElTableColumn prop="rank" label="职级" />
        <ElTableColumn prop="duties" label="职务" />
        <ElTableColumn label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="editTeacher(row)">编辑</ElButton>
            <ElButton link type="danger" size="small" @click="deleteTeacher(row)">删除</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>

      <div class="flex justify-end mt-4">
        <ElPagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          layout="total, prev, pager, next, jumper"
          :total="totalTeachers"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import {
  ElTable,
  ElTableColumn,
  ElInput,
  ElButton,
  ElPagination,
} from 'element-plus';
import { Search, Plus } from '@element-plus/icons-vue';

interface Teacher {
  id: number;
  name: string;
  teacherId: string;
  gender: '男' | '女';
  school: string;
  department: string;
  title: string;
  rank: string;
  duties: string;
}

const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

const mockTeacherData = ref<Teacher[]>([
  {
    id: 1,
    name: '张三',
    teacherId: '20050123',
    gender: '男',
    school: '南昌大学',
    department: '基础医学院',
    title: '教授',
    rank: '三级',
    duties: '博士生导师',
  },
  {
    id: 2,
    name: '李四',
    teacherId: '20100456',
    gender: '女',
    school: '南昌大学',
    department: '第一临床医学院',
    title: '副教授',
    rank: '四级',
    duties: '硕士生导师',
  },
  {
    id: 3,
    name: '王五',
    teacherId: '20150789',
    gender: '男',
    school: '南昌大学',
    department: '第二临床医学院',
    title: '主治医师',
    rank: '七级',
    duties: '教学秘书',
  },
  // Add more mock data as needed to test pagination
]);

const filteredData = computed(() =>
  mockTeacherData.value.filter(
    (teacher) =>
      teacher.name.includes(searchQuery.value) || teacher.teacherId.includes(searchQuery.value),
  ),
);

const totalTeachers = computed(() => filteredData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredData.value.slice(start, end);
});

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const addTeacher = () => {
  console.log('添加教师');
};

const editTeacher = (teacher: Teacher) => {
  console.log('编辑教师:', teacher);
};

const deleteTeacher = (teacher: Teacher) => {
  console.log('删除教师:', teacher);
};
</script>

<style scoped>
.teacher-management footer {
  padding: 20px 0;
}
</style>

