<template>
  <div>
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-bold">用户管理</h1>
        <p class="text-sm text-muted">CRUD 示例：查询 / 新增 / 编辑 / 删除 / 分页 / 详情</p>
      </div>
      <AppButton @click="handleCreate">
        <el-icon><Plus /></el-icon>
        新增用户
      </AppButton>
    </div>

    <AppSearchBar @search="handleSearch" @reset="handleReset">
      <div>
        <label class="mb-1 block text-xs text-muted">关键词</label>
        <el-input
          v-model="keyword"
          class="w-56"
          placeholder="用户名 / 昵称 / 邮箱"
          clearable
          @keyup.enter="handleSearch"
        />
      </div>
      <div>
        <label class="mb-1 block text-xs text-muted">状态</label>
        <el-select v-model="status" class="w-36" placeholder="全部" clearable>
          <el-option label="启用" value="active" />
          <el-option label="禁用" value="disabled" />
        </el-select>
      </div>
    </AppSearchBar>

    <div v-if="recentKeywords.length" class="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted">
      <span>最近搜索：</span>
      <span
        v-for="item in recentKeywords"
        :key="item"
        class="cursor-pointer rounded-full bg-gray-100 px-2 py-1 dark:bg-gray-700"
        @click="useKeyword(item)"
      >
        {{ item }}
      </span>
      <span class="cursor-pointer text-primary" @click="clearKeywords()">清空</span>
    </div>

    <div class="app-card p-4">
      <AppTable
        :data="list"
        :columns="columns"
        :loading="loading"
        selectable
        @selection-change="onSelectionChange"
      >
        <template #role="{ row }">
          <el-tag :type="roleTagType(row.role)" effect="light">{{ roleText(row.role) }}</el-tag>
        </template>
        <template #status="{ row }">
          <el-tag :type="row.status === 'active' ? 'success' : 'info'" effect="light">
            {{ row.status === 'active' ? '启用' : '禁用' }}
          </el-tag>
        </template>
        <template #createdAt="{ row }">
          {{ formatDateTime(row.createdAt, false) }}
        </template>
        <template #actions="{ row }">
          <div class="flex gap-2">
            <AppButton size="sm" variant="ghost" @click="navigateTo(`/users/${row.id}`)">详情</AppButton>
            <AppButton size="sm" variant="default" @click="handleEdit(row)">编辑</AppButton>
            <AppButton size="sm" variant="danger" @click="handleDelete(row)">删除</AppButton>
          </div>
        </template>
      </AppTable>

      <AppPagination
        :total="total"
        :page="page"
        :page-size="pageSize"
        @update:page-size="handleSizeChange"
        @change="handlePageChange"
      />
    </div>

    <AppModal v-model="dialogVisible" :title="editing?.id ? '编辑用户' : '新增用户'">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="name@example.com" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="选填" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" class="w-full">
            <el-option label="管理员" value="admin" />
            <el-option label="编辑" value="editor" />
            <el-option label="访客" value="viewer" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="active">启用</el-radio>
            <el-radio value="disabled">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <AppButton variant="default" @click="closeDialog">取消</AppButton>
        <AppButton class="ml-2" :loading="submitting" @click="handleSubmit">保存</AppButton>
      </template>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { UserItem, UserQuery } from '~/api/modules/user'
import { createUser, deleteUser, getUserList, updateUser } from '~/api/modules/user'

definePageMeta({ layout: 'admin', requiresAuth: true, title: '用户管理' })
useSeo({ title: '用户管理', description: '用户 CRUD 完整示例页面' })

const keyword = ref('')
const status = ref('')
const { recentKeywords, addKeyword, clearKeywords } = useAppStore()

const {
  page,
  pageSize,
  list,
  total,
  loading,
  dialogVisible,
  editing,
  load,
  onPageChange,
  onSelectionChange,
  openCreate,
  openEdit,
  closeDialog
} = useTable<UserItem>((query) => getUserList(query as unknown as UserQuery), {
  immediate: true,
  params: () => ({ keyword: keyword.value, status: status.value })
})

const columns = [
  { prop: 'id', label: 'ID', width: 70 },
  { prop: 'nickname', label: '昵称', minWidth: 100 },
  { prop: 'username', label: '用户名', minWidth: 110 },
  { prop: 'email', label: '邮箱', minWidth: 180 },
  { prop: 'phone', label: '手机号', minWidth: 130 },
  { prop: 'role', label: '角色', width: 100, slot: 'role' },
  { prop: 'status', label: '状态', width: 90, slot: 'status' },
  { prop: 'createdAt', label: '创建时间', width: 120, slot: 'createdAt' },
  { prop: 'actions', label: '操作', width: 230, slot: 'actions', fixed: 'right' as const }
]

const formRef = ref<FormInstance>()
const submitting = ref(false)
const form = reactive({
  username: '',
  nickname: '',
  email: '',
  phone: '',
  role: 'viewer',
  status: 'active' as 'active' | 'disabled'
})

const rules: FormRules = {
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (!value || isEmail(value)) callback()
        else callback(new Error('邮箱格式不正确'))
      },
      trigger: 'blur'
    }
  ],
  phone: [
    {
      validator: (_rule, value, callback) => {
        if (!value || isPhone(value)) callback()
        else callback(new Error('手机号格式不正确'))
      },
      trigger: 'blur'
    }
  ]
}

function roleText(role: string) {
  return ({ admin: '管理员', editor: '编辑', viewer: '访客' } as Record<string, string>)[role] || role
}

function roleTagType(role: string) {
  return ({ admin: 'danger', editor: 'warning', viewer: 'info' } as Record<string, any>)[role] || 'info'
}

function fillForm(row?: UserItem | null) {
  form.username = row?.username || ''
  form.nickname = row?.nickname || ''
  form.email = row?.email || ''
  form.phone = row?.phone || ''
  form.role = row?.role || 'viewer'
  form.status = row?.status || 'active'
}

function handleCreate() {
  fillForm(null)
  openCreate()
}

function handleEdit(row: UserItem) {
  fillForm(row)
  openEdit(row)
}

function handleSearch() {
  if (keyword.value) addKeyword(keyword.value)
  load(true)
}

function handleReset() {
  keyword.value = ''
  status.value = ''
  load(true)
}

function useKeyword(value: string) {
  keyword.value = value
  handleSearch()
}

function handleSizeChange(value: number) {
  pageSize.value = value
}

function handlePageChange(value: number) {
  onPageChange(value)
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    submitting.value = true
    try {
      if (editing.value?.id) {
        await updateUser(editing.value.id, { ...form })
        ElMessage.success('更新成功')
      } else {
        await createUser({ ...form })
        ElMessage.success('创建成功')
      }
      closeDialog()
      await load(true)
    } catch (error: any) {
      ElMessage.error(error?.message || '保存失败')
    } finally {
      submitting.value = false
    }
  })
}

async function handleDelete(row: UserItem) {
  try {
    await ElMessageBox.confirm(`确定删除用户「${row.nickname}」吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消'
    })
    await deleteUser(row.id)
    ElMessage.success('删除成功')
    await load()
  } catch (error: any) {
    if (error !== 'cancel' && error !== 'close') {
      ElMessage.error(error?.message || '删除失败')
    }
  }
}
</script>
