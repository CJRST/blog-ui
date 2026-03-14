<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const auth = useAuthStore()
const form = reactive({ username: 'admin', password: 'password' })
const errorMsg = ref('')

async function submit() {
  errorMsg.value = ''
  try {
    await auth.login(form.username, form.password)
    await navigateTo('/admin')
  } catch (err: any) {
    errorMsg.value = err?.data?.message || '登录失败'
  }
}
</script>

<template>
  <section class="mx-auto max-w-md card p-8">
    <h1 class="text-2xl font-semibold">后台登录</h1>
    <p class="mt-1 text-sm text-slate-500">默认账号：admin / password</p>
    <form class="mt-6 space-y-4" @submit.prevent="submit">
      <input v-model="form.username" class="w-full rounded-lg border p-3" placeholder="用户名" />
      <input v-model="form.password" class="w-full rounded-lg border p-3" type="password" placeholder="密码" />
      <button class="w-full rounded-lg bg-ink p-3 text-white">登录</button>
      <p v-if="errorMsg" class="text-sm text-red-600">{{ errorMsg }}</p>
    </form>
  </section>
</template>
