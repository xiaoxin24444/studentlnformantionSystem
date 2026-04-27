<template>
  <div class="app">
    <el-container>
      <el-header height="60px" style="background-color: #1976D2; color: white; display: flex; align-items: center; justify-content: space-between;">
        <div style="font-size: 20px; font-weight: bold;">医院挂号系统</div>
        <div>
          <el-menu :default-active="activeIndex" mode="horizontal" background-color="transparent" text-color="white" active-text-color="#ffd04b">
            <el-menu-item index="/" @click="navigate('/')">首页</el-menu-item>
            <el-menu-item index="/doctor/list" @click="navigate('/doctor/list')">医生列表</el-menu-item>
            <el-menu-item index="/appointment/list" @click="navigate('/appointment/list')">我的预约</el-menu-item>
            <el-menu-item v-if="!isLoggedIn" index="/login" @click="navigate('/login')">登录</el-menu-item>
            <el-menu-item v-if="!isLoggedIn" index="/register" @click="navigate('/register')">注册</el-menu-item>
            <el-menu-item v-if="isLoggedIn" index="/admin" @click="navigate('/admin')">管理员</el-menu-item>
            <el-menu-item v-if="isLoggedIn" index="logout" @click="logout">退出登录</el-menu-item>
          </el-menu>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
      <el-footer height="40px" style="text-align: center; line-height: 40px; background-color: #f5f5f5;">
        医院挂号系统 ©2026
      </el-footer>
    </el-container>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeIndex = ref('/')
const isLoggedIn = ref(false)

const navigate = (path) => {
  activeIndex.value = path
  router.push(path)
}

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  isLoggedIn.value = false
  router.push('/login')
}

onMounted(() => {
  const token = localStorage.getItem('token')
  if (token) {
    isLoggedIn.value = true
  }
})
</script>

<style scoped>
.app {
  height: 100vh;
}
</style>