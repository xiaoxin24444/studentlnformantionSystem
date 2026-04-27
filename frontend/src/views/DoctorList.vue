<template>
  <div class="doctor-list-container">
    <el-card class="filter-card">
      <template #header>
        <div class="filter-header">
          <span>筛选条件</span>
        </div>
      </template>
      <el-form :model="filterForm" inline>
        <el-form-item label="科室">
          <el-select v-model="filterForm.department_id" placeholder="请选择科室">
            <el-option
              v-for="dept in departments"
              :key="dept.id"
              :label="dept.name"
              :value="dept.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getDoctors">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <el-card class="doctor-list-card">
      <template #header>
        <div class="doctor-list-header">
          <span>医生列表</span>
        </div>
      </template>
      <el-row :gutter="20">
        <el-col :span="8" v-for="doctor in doctors" :key="doctor.id">
          <el-card class="doctor-item">
            <div class="doctor-info">
              <div class="doctor-avatar">
                <img :src="getDoctorAvatar(doctor.gender)" alt="医生头像">
              </div>
              <div class="doctor-details">
                <h3>{{ doctor.name }}</h3>
                <p class="doctor-title">{{ doctor.title }}</p>
                <p class="doctor-department">{{ doctor.department_name }}</p>
                <p class="doctor-intro">{{ doctor.introduction ? doctor.introduction.substring(0, 50) + '...' : '暂无介绍' }}</p>
                <el-button type="primary" size="small" @click="viewDoctorDetail(doctor.id)">查看详情</el-button>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <div v-if="doctors.length === 0" class="empty-state">
        <el-empty description="暂无医生数据" />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const route = useRoute()
const filterForm = ref({
  department_id: ''
})
const departments = ref([
  { id: 1, name: '内科' },
  { id: 2, name: '外科' },
  { id: 3, name: '儿科' },
  { id: 4, name: '妇产科' },
  { id: 5, name: '皮肤科' }
])
const doctors = ref([])

const getDoctors = async () => {
  try {
    const response = await axios.get('/api/doctor/list', {
      params: filterForm.value
    })
    if (response.code === 200) {
      doctors.value = response.data
    }
  } catch (error) {
    console.error('获取医生列表失败:', error)
  }
}

const viewDoctorDetail = (doctorId) => {
  router.push(`/doctor/detail/${doctorId}`)
}

const getDoctorAvatar = (gender) => {
  if (gender === '男') {
    return 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=male%20doctor%20professional%20avatar&image_size=square'
  } else {
    return 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=female%20doctor%20professional%20avatar&image_size=square'
  }
}

onMounted(() => {
  // 从路由参数中获取科室ID
  const departmentId = route.query.department_id
  if (departmentId) {
    filterForm.value.department_id = parseInt(departmentId)
  }
  getDoctors()
})
</script>

<style scoped>
.doctor-list-container {
  width: 100%;
}

.filter-card {
  margin-bottom: 20px;
}

.filter-header {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
}

.doctor-list-card {
  margin-bottom: 20px;
}

.doctor-list-header {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
}

.doctor-item {
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.doctor-item:hover {
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
}

.doctor-info {
  display: flex;
  padding: 10px;
}

.doctor-avatar {
  margin-right: 20px;
}

.doctor-avatar img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.doctor-details {
  flex: 1;
}

.doctor-details h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
}

.doctor-title {
  margin: 0 0 5px 0;
  color: #1976D2;
  font-size: 14px;
}

.doctor-department {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
}

.doctor-intro {
  margin: 0 0 15px 0;
  color: #999;
  font-size: 12px;
  line-height: 1.5;
}

.empty-state {
  padding: 40px 0;
  text-align: center;
}
</style>