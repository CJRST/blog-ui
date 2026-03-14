<template>
  <div>
    <header class="sticky top-0 z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <NuxtLink to="/" class="text-xl font-bold text-ink">CJR Blog</NuxtLink>
        <nav class="flex items-center gap-4 text-sm text-slate-600">
          <NuxtLink to="/" class="hover:text-ember">首页</NuxtLink>
          <NuxtLink to="/admin" class="hover:text-ember">管理后台</NuxtLink>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-5xl px-4 py-10">
      <slot />
    </main>
  </div>
</template>
