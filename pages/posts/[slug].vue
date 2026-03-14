<script setup lang="ts">
import type { PostDetail } from '~/composables/api-types'
import { buildPostSeo } from '~/composables/seo'

const route = useRoute()
const slug = route.params.slug as string

const { data, pending, error } = await useApiFetch<PostDetail>(`/posts/${slug}`)

watchEffect(() => {
  if (data.value) {
    useSeoMeta(buildPostSeo(data.value.title, data.value.summary, data.value.slug))
  }
})
</script>

<template>
  <article class="card p-8">
    <div v-if="pending" class="text-slate-500">文章加载中...</div>
    <div v-else-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">文章不存在或后端不可用。</div>
    <template v-else-if="data">
      <h1 class="text-4xl font-semibold">{{ data.title }}</h1>
      <p class="mt-2 text-sm text-slate-500">阅读量：{{ data.viewCount }}</p>
      <div class="prose-content mt-8" v-html="data.renderedContent" />
    </template>
  </article>
</template>
