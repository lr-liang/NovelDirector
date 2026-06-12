<script setup lang="ts">
</script>

<template>
  <div class="app">
    <header class="top-bar">
      <div class="top-bar-inner">
        <div class="brand">
          <h1>AI 配音</h1>
        </div>
        <nav>
          <router-link to="/">首页</router-link>
          <router-link to="/history">历史记录</router-link>
        </nav>
      </div>
    </header>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  background: #000;
  color: #f5f5f7;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text',
    'Helvetica Neue', 'Segoe UI', sans-serif;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
html {
  color-scheme: dark;
}
::selection {
  background: rgba(0, 113, 227, 0.3);
  color: #fff;
}
</style>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.top-bar-inner {
  max-width: 980px;
  margin: 0 auto;
  padding: 0 32px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand h1 {
  font-size: 18px;
  font-weight: 600;
  color: #f5f5f7;
  letter-spacing: -0.3px;
}

nav {
  display: flex;
  gap: 28px;
}

nav a {
  color: #86868b;
  text-decoration: none;
  font-size: 13px;
  font-weight: 400;
  transition: color 0.2s;
  letter-spacing: -0.1px;
}

nav a:hover {
  color: #f5f5f7;
}

nav a.router-link-active {
  color: #f5f5f7;
}

.content {
  flex: 1;
  max-width: 980px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 32px 80px;
}
</style>
