<template>
  <div class="p-4 student-management">
    <div class="flex items-center justify-between mb-4">
    </div>

    <div class="bg-white p-4 rounded">
      <div class="flex items-center justify-between mb-4">
        <ElInput v-model="searchQuery" placeholder="按姓名或学号搜索" class="w-64" clearable>
          <template #append>
            <ElButton :icon="Search" />
          </template>
        </ElInput>
        <div class="flex space-x-2">
          <ElButton :icon="Refresh" @click="syncData">从数据中心同步</ElButton>
          <ElButton type="primary" :icon="Plus" @click="addStudent">添加学生</ElButton>
        </div>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="name" label="姓名" width="100" />
        <ElTableColumn prop="studentId" label="学号" width="120" />
        <ElTableColumn prop="gender" label="性别" width="80" />
        <ElTableColumn prop="phone" label="手机号" width="120" />
        <ElTableColumn prop="school" label="学校" />
        <ElTableColumn prop="college" label="学院" />
        <ElTableColumn prop="major" label="专业" />
        <ElTableColumn prop="grade" label="年级" width="100" />
        <ElTableColumn prop="class" label="班级" width="120" />
        <ElTableColumn label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="editStudent(row)">编辑</ElButton>
            <ElButton link type="danger" size="small" @click="deleteStudent(row)">删除</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>

      <div class="flex justify-end mt-4">
        <ElPagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          layout="total, prev, pager, next, jumper"
          :total="totalStudents"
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
import { Search, Plus, Refresh } from '@element-plus/icons-vue';

interface Student {
  id: number;
  name: string;
  studentId: string;
  gender: '男' | '女';
  phone: string;
  school: string;
  college: string;
  major: string;
  grade: string;
  class: string;
}

const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

const mockStudentData = ref<Student[]>([
  {
    id: 1,
    name: '王小明',
    studentId: '8105210521',
    gender: '男',
    phone: '13812345678',
    school: '南昌大学',
    college: '第一临床医学院',
    major: '临床医学',
    grade: '2021级',
    class: '临床5班',
  },
  {
    id: 2,
    name: '李静',
    studentId: '8105210522',
    gender: '女',
    phone: '13987654321',
    school: '南昌大学',
    college: '第一临床医学院',
    major: '临床医学',
    grade: '2021级',
    class: '临床5班',
  },
  {
    id: 3,
    name: '赵四',
    studentId: 'g105220101',
    gender: '男',
    phone: '13711112222',
    school: '外校',
    college: '赣南医学院',
    major: '麻醉学',
    grade: '2022级',
    class: '麻醉1班',
  },
  // Add more mock data as needed to test pagination
]);

const filteredData = computed(() =>
  mockStudentData.value.filter(
    (student) =>
      student.name.includes(searchQuery.value) || student.studentId.includes(searchQuery.value),
  ),
);

const totalStudents = computed(() => filteredData.value.length);

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredData.value.slice(start, end);
});

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const syncData = () => {
  console.log('从数据中心同步');
};

const addStudent = () => {
  console.log('添加学生');
};

const editStudent = (student: Student) => {
  console.log('编辑学生:', student);
};

const deleteStudent = (student: Student) => {
  console.log('删除学生:', student);
};
</script>

<style scoped>
.student-management footer {
  padding: 20px 0;
}
</style>

