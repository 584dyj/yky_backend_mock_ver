<template>
  <div class="p-4 student-management">
    <div class="flex items-center justify-between mb-4"></div>

    <div class="bg-white p-4 rounded">
      <div class="flex items-center justify-between mb-4">
        <ElInput
          v-model="searchQuery"
          :placeholder="t('management.student.searchPlaceholder')"
          class="w-64"
          clearable
        >
          <template #append>
            <ElButton :icon="Search" />
          </template>
        </ElInput>
        <div class="flex space-x-2">
          <ElButton :icon="Refresh" @click="syncData">{{
            t('management.student.syncData')
          }}</ElButton>
          <ElButton type="primary" :icon="Plus" @click="addStudent">{{
            t('management.student.add')
          }}</ElButton>
        </div>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="name" :label="t('common.name')" width="100" />
        <ElTableColumn prop="studentId" :label="t('management.student.studentId')" width="120" />
        <ElTableColumn prop="gender" :label="t('common.gender')" width="80">
          <template #default="{ row }">
            {{ t('common.' + row.gender) }}
          </template>
        </ElTableColumn>
        <ElTableColumn prop="phone" :label="t('management.student.phone')" width="120" />
        <ElTableColumn prop="school" :label="t('common.school')" />
        <ElTableColumn prop="college" :label="t('management.student.college')" />
        <ElTableColumn prop="major" :label="t('management.student.major')" />
        <ElTableColumn prop="grade" :label="t('management.student.grade')" width="100" />
        <ElTableColumn prop="class" :label="t('management.student.class')" width="120" />
        <ElTableColumn :label="t('common.actions')" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="editStudent(row)">{{
              t('common.edit')
            }}</ElButton>
            <ElButton link type="danger" size="small" @click="deleteStudent(row)">{{
              t('common.delete')
            }}</ElButton>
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
import { ElTable, ElTableColumn, ElInput, ElButton, ElPagination } from 'element-plus';
import { Search, Plus, Refresh } from '@element-plus/icons-vue';
import { useI18n } from '@vben/locales';

const { t } = useI18n();

interface Student {
  id: number;
  name: string;
  studentId: string;
  gender: 'male' | 'female';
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
    name: t('management.student.mockData.name1'),
    studentId: '8105210521',
    gender: 'male',
    phone: '13812345678',
    school: t('management.student.mockData.school1'),
    college: t('management.student.mockData.college1'),
    major: t('management.student.mockData.major1'),
    grade: t('management.student.mockData.grade1'),
    class: t('management.student.mockData.class1'),
  },
  {
    id: 2,
    name: t('management.student.mockData.name2'),
    studentId: '8105210522',
    gender: 'female',
    phone: '13987654321',
    school: t('management.student.mockData.school1'),
    college: t('management.student.mockData.college1'),
    major: t('management.student.mockData.major1'),
    grade: t('management.student.mockData.grade1'),
    class: t('management.student.mockData.class1'),
  },
  {
    id: 3,
    name: t('management.student.mockData.name3'),
    studentId: 'g105220101',
    gender: 'male',
    phone: '13711112222',
    school: t('management.student.mockData.school2'),
    college: t('management.student.mockData.college2'),
    major: t('management.student.mockData.major2'),
    grade: t('management.student.mockData.grade2'),
    class: t('management.student.mockData.class2'),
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

