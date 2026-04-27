<template>
  <div class="doctor-detail-container">
    <el-card class="doctor-detail-card">
      <div class="doctor-info">
        <div class="doctor-avatar">
          <img :src="getDoctorAvatar(doctor.gender)" alt="医生头像">
        </div>
        <div class="doctor-details">
          <h2>{{ doctor.name }}</h2>
          <p class="doctor-title">{{ doctor.title }}</p>
          <p class="doctor-department">{{ doctor.department_name }}</p>
          <p class="doctor-phone">联系电话：{{ doctor.phone }}</p>
        </div>
      </div>
      <div class="doctor-introduction">
        <h3>医生简介</h3>
        <p>{{ doctor.introduction || '暂无简介' }}</p>
      </div>
      <div class="appointment-section">
        <h3>预约挂号</h3>
        <el-form :model="appointmentForm" :rules="rules" ref="appointmentFormRef">
          <el-form-item label="预约日期" prop="appointment_date">
            <el-date-picker
              v-model="appointmentForm.appointment_date"
              type="date"
              placeholder="选择预约日期"
              :disabled-date="disabledDate"
              style="width: 100%;"
            ></el-date-picker>
          </el-form-item>
          <el-form-item label="预约时间" prop="appointment_time">
            <el-select v-model="appointmentForm.appointment_time" placeholder="选择预约时间" style="width: 100%;">
              <el-option
                v-for="time in timeSlots"
                :key="time"
                :label="time"
                :value="time"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="createAppointment">确认预约</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const doctor = ref({})
const appointmentForm = ref({
  appointment_date: '',
  appointment_time: ''
})
const timeSlots = ref([
  '08:00-08:30',
  '08:30-09:00',
  '09:00-09:30',
  '09:30-10:00',
  '10:00-10:30',
  '10:30-11:00',
  '11:00-11:30',
  '14:00-14:30',
  '14:30-15:00',
  '15:00-15:30',
  '15:30-16:00',
  '16:00-16:30',
  '16:30-17:00'
])

const rules = {
  appointment_date: [
    { required: true, message: '请选择预约日期', trigger: 'change' }
  ],
  appointment_time: [
    { required: true, message: '请选择预约时间', trigger: 'change' }
  ]
}

const appointmentFormRef = ref(null)

const getDoctorDetail = async () => {
  try {
    const { id } = route.params
    const response = await axios.get(`/api/doctor/detail/${id}`)
    if (response.code === 200) {
      doctor.value = response.data
    }
  } catch (error) {
    console.error('获取医生详情失败:', error)
  }
}

const createAppointment = async () => {
  await appointmentFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          ElMessage.warning('请先登录')
          router.push('/login')
          return
        }
        
        const { id } = route.params
        const response = await axios.post('/api/appointment/create', {
          doctor_id: id,
          appointment_date: appointmentForm.value.appointment_date,
          appointment_time: appointmentForm.value.appointment_time
        })
        
        if (response.code === 200) {
          ElMessage.success('预约成功')
          router.push('/appointment/list')
        } else {
          ElMessage.error(response.message)
        }
      } catch (error) {
        ElMessage.error('预约失败，请稍后重试')
      }
    }
  })
}

const disabledDate = (time) => {
  return time.getTime() < Date.now() - 8.64e7
}

const getDoctorAvatar = (gender) => {
  if (gender === '男') {
    return 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=male%20doctor%20professional%20avatar&image_size=square'
  } else {
    return 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=female%20doctor%20professional%20avatar&image_size=square'
  }
}

onMounted(() => {
  getDoctorDetail()
})
</script>

<style scoped>
.doctor-detail-container {
  width: 100%;
}

.doctor-detail-card {
  margin-bottom: 20px;
}

.doctor-info {
  display: flex;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 20px;
}

.doctor-avatar {
  margin-right: 30px;
}

.doctor-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

.doctor-details h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
}

.doctor-title {
  margin: 0 0 10px 0;
  color: #1976D2;
  font-size: 18px;
}

.doctor-department {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 16px;
}

.doctor-phone {
  margin: 0;
  color: #999;
  font-size: 14px;
}

.doctor-introduction {
  padding: 0 20px 20px;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 20px;
}

.doctor-introduction h3 {
  margin: 0 0 10px 0;
  font-size: 18px;
}

.doctor-introduction p {
  margin: 0;
  line-height: 1.6;
  color: #333;
}

.appointment-section {
  padding: 0 20px 20px;
}

.appointment-section h3 {
  margin: 0 0 20px 0;
  font-size: 18px;
}
</style>