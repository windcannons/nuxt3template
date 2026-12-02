<template>
  <div>
    <h1 class="text-2xl font-bold">{{ t('login.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('login.subtitle') }}</p>

    <a-form
      ref="formRef"
      :model="form"
      :rules="rules"
      class="mt-6"
      layout="vertical"
      @keyup.enter="handleSubmit"
    >
      <a-form-item :label="t('login.username')" name="username">
        <a-input v-model:value="form.username" size="large" placeholder="admin">
          <template #prefix><UserOutlined /></template>
        </a-input>
      </a-form-item>
      <a-form-item :label="t('login.password')" name="password">
        <a-input-password v-model:value="form.password" size="large" placeholder="123456">
          <template #prefix><LockOutlined /></template>
        </a-input-password>
      </a-form-item>
      <a-checkbox v-model:checked="remember" class="mb-4">记住账号</a-checkbox>
      <AppButton block size="lg" :loading="loading" @click="handleSubmit">
        {{ t('login.submit') }}
      </AppButton>
    </a-form>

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
import UserOutlined from '@ant-design/icons-vue/es/icons/UserOutlined'
import LockOutlined from '@ant-design/icons-vue/es/icons/LockOutlined'
import type { FormInstance, Rule } from 'ant-design-vue/es/form'
import message from 'ant-design-vue/lib/message'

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

const rules: Record<string, Rule[]> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

async function handleSubmit() {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  loading.value = true
  try {
    await login({ username: form.username, password: form.password })
    if (remember.value) storage.set('last-username', form.username)
    else storage.remove('last-username')
    message.success('登录成功')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await navigateTo(redirect)
  } catch (error: any) {
    message.error(error?.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>
