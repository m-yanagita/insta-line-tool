<script setup lang="ts">
import { ref } from 'vue'

type Request = {
  id: number
  title: string
  status: string
}

const requests = ref<Request[]>([
  {
    id: 1,
    title: 'ホームページ修正',
    status: '未着手'
  },
  {
    id: 2,
    title: '予約フォーム追加',
    status: '対応中'
  }
])

</script>

<template>
  <div>
    <h1>依頼一覧</h1>

    <ul>
      <li
        v-for="request in requests"
        :key="request.id"
      >
        {{ request.title }} - {{ request.status }}
      </li>
    </ul>
  </div>
</template>

<style>
  h1 {
    margin-bottom: 1rem;
    justify-content: center;
  }
  ul {
    list-style-type: none;
    padding: 0;
  }
  li {
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
</style>