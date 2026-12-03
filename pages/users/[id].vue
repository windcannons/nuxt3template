<template>
  <div>
    <div class="mb-4 flex items-center gap-3">
      <AppButton variant="default" size="sm" @click="navigateTo('/users')">返回列表</AppButton>
      <h1 class="text-xl font-bold">用户详情</h1>
    </div>

    <div v-if="pending" class="app-card p-6">
      <AppLoading />
    </div>

    <div v-else-if="user" class="app-card p-6">
      <div class="flex items-center gap-4">
        <AppImage :src="user.avatar" size="56px" />
        <div>
          <p class="text-lg font-semibold">{{ user.nickname }}</p>
          <p class="text-sm text-muted">@{{ user.username }}</p>
        </div>
      </div>

      <a-descriptions :column="2" bordered class="mt-6">
        <a-descriptions-item label="用户 ID">{{ user.id }}</a-descriptions-item>
        <a-descriptions-item label="角色">{{ user.role }}</a-descriptions-item>
        <a-descriptions-item label="邮箱">{{ user.email }}</a-descriptions-item>
        <a-descriptions-item label="手机号">{{ user.phone || '-' }}</a-descriptions-item>
        <a-descriptions-item label="状态">
          {{ user.status === 'active' ? '启用' : '禁用' }}
        </a-descriptions-item>
        <a-descriptions-item label="创建时间">
          {{ formatDateTime(user.createdAt) }}
        </a-descriptions-item>
      </a-descriptions>
    </div>

    <AppEmpty v-else description="用户不存在或已被删除" />
  </div>
</template>

<script setup lang="ts">
import type { UserItem } from '~/api/modules/user'
import { getUserDetail } from '~/api/modules/user'

definePageMeta({ layout: 'admin', requiresAuth: true, title: '用户详情' })
useSeo({ title: '用户详情', noindex: true })

const route = useRoute()
const userId = computed(() => String(route.params.id))

const { data: user, pending } = await useAsyncData<UserItem | null>(
  `user-detail-${userId.value}`,
  async () => {
    try {
      return await getUserDetail(userId.value)
    } catch {
      return null
    }
  }
)
</script>
