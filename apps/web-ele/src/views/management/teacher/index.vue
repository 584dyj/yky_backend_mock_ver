<template>
  <div class="p-4 teacher-management">
    <div class="flex items-center justify-between mb-4"></div>

    <div class="bg-white p-4 rounded">
      <div class="flex items-center justify-between mb-4">
        <ElInput
          v-model="searchQuery"
          :placeholder="t('management.teacher.searchPlaceholder')"
          class="w-64"
          clearable
        >
          <template #append>
            <ElButton :icon="Search" />
          </template>
        </ElInput>
        <ElButton type="primary" :icon="Plus" @click="addTeacher">{{
          t('management.teacher.add')
        }}</ElButton>
      </div>

      <ElTable :data="pagedData" :style="{ width: '100%' }" border>
        <ElTableColumn prop="name" :label="t('common.name')" width="100" />
        <ElTableColumn prop="teacherId" :label="t('management.teacher.teacherId')" width="120" />
        <ElTableColumn prop="gender" :label="t('common.gender')" width="80">
          <template #default="{ row }">
            {{ t('common.' + row.gender) }}
          </template>
        </ElTableColumn>
        <ElTableColumn prop="school" :label="t('common.school')" />
        <ElTableColumn prop="department" :label="t('common.department')" />
        <ElTableColumn prop="title" :label="t('management.teacher.professionalTitle')" />
        <ElTableColumn prop="rank" :label="t('management.teacher.rank')" />
        <ElTableColumn prop="duties" :label="t('management.teacher.duties')" />
        <ElTableColumn :label="t('common.actions')" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" size="small" @click="editTeacher(row)">{{
              t('common.edit')
            }}</ElButton>
            <ElButton link type="danger" size="small" @click="deleteTeacher(row)">{{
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
          :total="totalTeachers"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { ElTable, ElTableColumn, ElInput, ElButton, ElPagination } from 'element-plus';
import { Search, Plus } from '@element-plus/icons-vue';

import { useI18n } from '@vben/locales';

const { t } = useI18n();

interface Teacher {
  id: number;
  name: string;
  teacherId: string;
  gender: 'male' | 'female';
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
    name: t('management.teacher.mockData.name1'),
    teacherId: '20050123',
    gender: 'male',
    school: t('common.school'),
    department: t('common.department'),
    title: t('management.teacher.mockData.title1'),
    rank: t('management.teacher.mockData.rank1'),
    duties: t('management.teacher.mockData.duties1'),
  },
  {
    id: 2,
    name: t('management.teacher.mockData.name2'),
    teacherId: '20100456',
    gender: 'female',
    school: t('common.school'),
    department: t('common.department'),
    title: t('management.teacher.mockData.title2'),
    rank: t('management.teacher.mockData.rank2'),
    duties: t('management.teacher.mockData.duties2'),
  },
  {
    id: 3,
    name: t('management.teacher.mockData.name3'),
    teacherId: '20150789',
    gender: 'male',
    school: t('common.school'),
    department: t('common.department'),
    title: t('management.teacher.mockData.title3'),
    rank: t('management.teacher.mockData.rank3'),
    duties: t('management.teacher.mockData.duties3'),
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
