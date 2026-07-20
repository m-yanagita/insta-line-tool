<template>
  <div>
    <header>
      <h1>依頼管理アプリ</h1>
      <nav>
        <NuxtLink to="/">依頼一覧</NuxtLink>
        <NuxtLink to="/create">依頼登録</NuxtLink>
      </nav>
    </header>
  </div>
  <div>
    <NuxtPage />
  </div>
</template>

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background-color: #f5f5f5;
  }
  nav a {
    margin-right: 1rem;
    text-decoration: none;
    color: #333;
  }
  nav a:hover {
    text-decoration: underline;
  }
</style>