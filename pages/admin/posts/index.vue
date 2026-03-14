<script setup lang="ts">
import type { ApiPage, PostSummary } from '~/composables/api-types'
import { apiRequest } from '~/composables/use-api'

definePageMeta({ middleware: 'auth' })

const page = ref<ApiPage<PostSummary> | null>(null)
const errorMsg = ref('')
const loading = ref(false)

const form = reactive({
  title: '',
  slug: '',
  markdownContent: '',
  summary: '',
  published: true
})

async function loadPosts() {
  loading.value = true
  errorMsg.value = ''
  try {
    page.value = await apiRequest<ApiPage<PostSummary>>('/admin/posts', {
      method: 'GET',
      query: { page: 0, size: 20 }
    })
  } catch (err: any) {
    errorMsg.value = err?.data?.message || '加载文章失败'
  } finally {
    loading.value = false
  }
}

async function createPost() {
  errorMsg.value = ''
  try {
    await apiRequest('/admin/posts', {
      method: 'POST',
      body: {
        ...form,
        categoryId: null,
        tagIds: []
      }
    })
    form.title = ''
    form.slug = ''
    form.markdownContent = ''
    form.summary = ''
    await loadPosts()
  } catch (err: any) {
    errorMsg.value = err?.data?.message || '创建文章失败'
  }
}

onMounted(loadPosts)
</script>

<template>
  <section class="space-y-6">
    <div class="card p-6">
      <h1 class="text-2xl font-semibold">文章管理</h1>
      <form class="mt-4 grid gap-3" @submit.prevent="createPost">
        <input v-model="form.title" class="rounded-lg border p-3" placeholder="标题" required />
        <input v-model="form.slug" class="rounded-lg border p-3" placeholder="slug，例如 hello-world" required />
        <textarea v-model="form.summary" class="rounded-lg border p-3" placeholder="摘要" />
        <textarea v-model="form.markdownContent" class="min-h-48 rounded-lg border p-3" placeholder="Markdown 内容" required />
        <label class="flex items-center gap-2 text-sm">
          <input v-model="form.published" type="checkbox" />
          直接发布
        </label>
        <button class="rounded-lg bg-ink px-4 py-2 text-white">新建文章</button>
      </form>
      <p v-if="errorMsg" class="mt-3 text-sm text-red-600">{{ errorMsg }}</p>
    </div>

    <div class="card p-6">
      <h2 class="text-xl font-semibold">文章列表</h2>
      <p v-if="loading" class="mt-2 text-slate-500">加载中...</p>
      <ul v-else class="mt-4 space-y-3">
        <li v-for="item in page?.content || []" :key="item.id" class="rounded-lg border p-4">
          <div class="font-medium">{{ item.title }}</div>
          <div class="text-sm text-slate-500">/{{ item.slug }}</div>
        </li>
      </ul>
    </div>
  </section>
</template>
