<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()

async function handleLogout() {
  auth.logout()
  await navigateTo('/admin/login')
}
</script>

<template>
  <section class="space-y-6">
    <div class="card p-8">
      <h1 class="text-3xl font-semibold">管理后台</h1>
      <p class="mt-2 text-slate-600">文章、评论、分类标签、上传统一管理。</p>
      <div class="mt-4 flex gap-3">
        <NuxtLink to="/admin/posts" class="rounded-lg bg-ink px-4 py-2 text-white">文章管理</NuxtLink>
        <NuxtLink to="/admin/comments" class="rounded-lg border px-4 py-2">评论审核</NuxtLink>
        <button class="rounded-lg border px-4 py-2" @click="handleLogout">退出登录</button>
      </div>
    </div>
  </section>
</template>
