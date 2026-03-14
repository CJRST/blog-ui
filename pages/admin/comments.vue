<script setup lang="ts">
import type { CommentResponse } from '~/types/comment'
import { apiRequest } from '~/composables/use-api'

definePageMeta({ middleware: 'auth' })

const pending = ref<CommentResponse[]>([])
const errorMsg = ref('')

async function loadPending() {
  errorMsg.value = ''
  try {
    pending.value = await apiRequest<CommentResponse[]>('/admin/comments/pending', { method: 'GET' })
  } catch (err: any) {
    errorMsg.value = err?.data?.message || '加载待审核评论失败'
  }
}

async function approve(id: number, approved: boolean) {
  await apiRequest(`/admin/comments/${id}/approve`, {
    method: 'PATCH',
    query: { approved }
  })
  await loadPending()
}

onMounted(loadPending)
</script>

<template>
  <section class="card p-6">
    <h1 class="text-2xl font-semibold">评论审核</h1>
    <p v-if="errorMsg" class="mt-2 text-sm text-red-600">{{ errorMsg }}</p>
    <ul class="mt-4 space-y-3">
      <li v-for="item in pending" :key="item.id" class="rounded-lg border p-4">
        <div class="text-sm text-slate-500">{{ item.authorName }} · 文章ID {{ item.postId }}</div>
        <p class="mt-1">{{ item.content }}</p>
        <div class="mt-3 flex gap-2">
          <button class="rounded bg-emerald-600 px-3 py-1 text-sm text-white" @click="approve(item.id, true)">通过</button>
          <button class="rounded bg-slate-500 px-3 py-1 text-sm text-white" @click="approve(item.id, false)">保持待审</button>
        </div>
      </li>
    </ul>
  </section>
</template>
