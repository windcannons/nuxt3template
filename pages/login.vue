<template>
  <div>
    <h1 class="text-2xl font-bold">{{ t('login.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('login.subtitle') }}</p>

    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      class="mt-6"
      label-position="top"
      @keyup.enter="handleSubmit"
    >
      <el-form-item :label="t('login.username')" prop="username">
        <el-input v-model="form.username" size="large" placeholder="admin" :prefix-icon="User" />
      </el-form-item>
      <el-form-item :label="t('login.password')" prop="password">
        <el-input
          v-model="form.password"
          type="password"
          size="large"
          show-password
          placeholder="123456"
          :prefix-icon="Lock"
        />
      </el-form-item>
      <el-checkbox v-model="remember" class="mb-4">记住账号</el-checkbox>
      <AppButton block size="lg" :loading="loading" @click="handleSubmit">
        {{ t('login.submit') }}
      </AppButton>
    </el-form>

    <div
      class="mt-4 rounded-lg bg-primary-50 p-3 text-xs text-primary-700 dark:bg-gray-800 dark:text-primary-300"
    >
      {{ t('login.tip') }}
    </div>

    <div class="mt-6 text-center text-sm">
      <NuxtLink to="/" class="text-muted hover:text-primary">返回首页</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Lock, User } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

definePageMeta({ layout: 'auth' })
useSeo({ title: '登录', description: 'Nuxt3 Template 登录页示例' })

const { t } = useI18n()
const route = useRoute()
const { login } = useAuth()

const formRef = ref<FormInstance>()
const loading = ref(false)
const remember = ref(true)
const form = reactive({
  username: storage.get<string>('last-username') || 'admin',
  password: '123456'
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await login({ username: form.username, password: form.password })
      if (remember.value) storage.set('last-username', form.username)
      else storage.remove('last-username')
      ElMessage.success('登录成功')
      const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
      await navigateTo(redirect)
    } catch (error: any) {
      ElMessage.error(error?.message || '登录失败')
    } finally {
      loading.value = false
    }
  })
}
</script>
