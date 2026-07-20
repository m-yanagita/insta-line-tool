<script setup lang="ts">
import { ref } from 'vue'

const title = ref('')
const customer = ref('')
const content = ref('')
const deadline = ref('')
</script>

<template>
  <div>
    <h1>依頼登録画面</h1>

    <input type="text" placeholder="タイトル" v-model="title" />
    <input type="text" placeholder="顧客名" v-model="customer" />
    <input type="text" placeholder="依頼内容" v-model="content" />
    <input type="text" placeholder="納期" v-model="deadline" />
    <button>登録</button>
  </div>
</template>

<style>
  h1 {
    margin-bottom: 1rem;
    justify-content: center;
  }
  input {
    display: block;
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    width: 100%;
    box-sizing: border-box;
  }
  button {
    padding: 0.5rem 1rem;
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  button:hover {
    background-color: #0056b3;
  }
</style>