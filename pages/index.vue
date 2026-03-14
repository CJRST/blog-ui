<script setup lang="ts">
import type { ApiPage, PostSummary } from '~/composables/api-types'

useSeoMeta({
  title: '首页',
  description: 'CJR 个人博客，记录开发与思考。'
})

const { data, pending, error } = await useApiFetch<ApiPage<PostSummary>>('/posts', {
  query: { page: 0, size: 10 }
})
</script>

<template>
  <section class="space-y-6">
    <div class="card p-8">
      <h1 class="text-4xl font-semibold text-ink">技术与写作的交汇处</h1>
      <p class="mt-3 text-slate-600">Java 后端、Nuxt 前端、前后端分离博客模板。</p>
    </div>

    <div v-if="pending" class="text-slate-500">加载中...</div>
    <div v-else-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">加载失败，请检查后端服务。</div>

    <div v-else class="space-y-4">
      <article v-for="post in data?.content || []" :key="post.id" class="card p-6 transition hover:-translate-y-1">
        <NuxtLink :to="`/posts/${post.slug}`" class="text-2xl font-semibold text-ink hover:text-ember">
          {{ post.title }}
        </NuxtLink>
        <p class="mt-3 text-slate-600">{{ post.summary || '暂无摘要' }}</p>
        <div class="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
          <span v-if="post.category" class="rounded-full bg-orange-100 px-2 py-1">{{ post.category }}</span>
          <span v-for="tag in post.tags" :key="tag" class="rounded-full bg-sky-100 px-2 py-1">{{ tag }}</span>
        </div>
      </article>
    </div>
  </section>
</template>
