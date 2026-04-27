<template>
  <div class="appointment-list-container">
    <el-card class="appointment-list-card">
      <template #header>
        <div class="appointment-list-header">
          <span>我的预约</span>
        </div>
      </template>
      <el-table :data="appointments" style="width: 100%">
        <el-table-column prop="id" label="预约编号" width="100"></el-table-column>
        <el-table-column label="医生信息" width="200">
          <template #default="scope">
            <div>
              <p>{{ scope.row.doctor_name }}</p>
              <p class="doctor-title">{{ scope.row.title }}</p>
              <p class="doctor-department">{{ scope.row.department_name }}</p>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="appointment_date" label="预约日期" width="150"></el-table-column>
        <el-table-column prop="appointment_time" label="预约时间" width="150"></el-table-column>
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button
              v-if="scope.row.status === '待确认'"
              type="danger"
              size="small"
              @click="cancelAppointment(scope.row.id)"
            >
              取消预约
            </el-button>
            <el-button
              v-else
              type="info"
              size="small"
              disabled
            >
              无法操作
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div v-if="appointments.length === 0" class="empty-state">
        <el-empty description="暂无预约记录" />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const appointments = ref([])

const getAppointments = async () => {
  try {
    const response = await axios.get('/api/appointment/user/list')
    if (response.code === 200) {
      appointments.value = response.data
    }
  } catch (error) {
    console.error('获取预约列表失败:', error)
  }
}

const cancelAppointment = async (appointmentId) => {
  try {
    const response = await axios.put(`/api/appointment/cancel/${appointmentId}`)
    if (response.code === 200) {
      ElMessage.success('取消预约成功')
      getAppointments()
    } else {
      ElMessage.error(response.message)
    }
  } catch (error) {
    ElMessage.error('取消预约失败，请稍后重试')
  }
}

const getStatusType = (status) => {
  switch (status) {
    case '待确认':
      return 'warning'
    case '已确认':
      return 'primary'
    case '已完成':
      return 'success'
    case '已取消':
      return 'danger'
    default:
      return ''
  }
}

onMounted(() => {
  getAppointments()
})
</script>

<style scoped>
.appointment-list-container {
  width: 100%;
}

.appointment-list-card {
  margin-bottom: 20px;
}

.appointment-list-header {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
}

.doctor-title {
  font-size: 12px;
  color: #1976D2;
  margin: 2px 0;
}

.doctor-department {
  font-size: 12px;
  color: #666;
  margin: 2px 0;
}

.empty-state {
  padding: 40px 0;
  text-align: center;
}
</style>