<template>
  <div class="admin-container">
    <el-card class="admin-card">
      <template #header>
        <div class="admin-header">
          <span>管理员控制台</span>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="科室管理" name="departments">
          <el-button type="primary" @click="showAddDepartmentDialog">添加科室</el-button>
          <el-table :data="departments" style="width: 100%">
            <el-table-column prop="id" label="科室编号" width="100"></el-table-column>
            <el-table-column prop="name" label="科室名称" width="200"></el-table-column>
            <el-table-column prop="description" label="科室描述"></el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button type="primary" size="small" @click="showEditDepartmentDialog(scope.row)">
                  编辑
                </el-button>
                <el-button type="danger" size="small" @click="deleteDepartment(scope.row.id)">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="医生管理" name="doctors">
          <el-button type="primary" @click="showAddDoctorDialog">添加医生</el-button>
          <el-table :data="doctors" style="width: 100%">
            <el-table-column prop="id" label="医生编号" width="100"></el-table-column>
            <el-table-column prop="name" label="医生姓名" width="150"></el-table-column>
            <el-table-column prop="gender" label="性别" width="80"></el-table-column>
            <el-table-column prop="age" label="年龄" width="80"></el-table-column>
            <el-table-column prop="title" label="职称" width="150"></el-table-column>
            <el-table-column prop="department_name" label="所属科室" width="150"></el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button type="primary" size="small" @click="showEditDoctorDialog(scope.row)">
                  编辑
                </el-button>
                <el-button type="danger" size="small" @click="deleteDoctor(scope.row.id)">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="预约管理" name="appointments">
          <el-table :data="allAppointments" style="width: 100%">
            <el-table-column prop="id" label="预约编号" width="100"></el-table-column>
            <el-table-column prop="user_name" label="患者姓名" width="150"></el-table-column>
            <el-table-column prop="doctor_name" label="医生姓名" width="150"></el-table-column>
            <el-table-column prop="department_name" label="科室" width="150"></el-table-column>
            <el-table-column prop="appointment_date" label="预约日期" width="150"></el-table-column>
            <el-table-column prop="appointment_time" label="预约时间" width="150"></el-table-column>
            <el-table-column prop="status" label="状态" width="120">
              <template #default="scope">
                <el-tag :type="getStatusType(scope.row.status)">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-select v-model="scope.row.status" @change="updateAppointmentStatus(scope.row.id, scope.row.status)">
                  <el-option label="待确认" value="待确认"></el-option>
                  <el-option label="已确认" value="已确认"></el-option>
                  <el-option label="已完成" value="已完成"></el-option>
                  <el-option label="已取消" value="已取消"></el-option>
                </el-select>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 添加/编辑科室对话框 -->
    <el-dialog
      v-model="departmentDialogVisible"
      :title="departmentDialogTitle"
      width="500px"
    >
      <el-form :model="departmentForm" :rules="departmentRules" ref="departmentFormRef">
        <el-form-item label="科室名称" prop="name">
          <el-input v-model="departmentForm.name" placeholder="请输入科室名称"></el-input>
        </el-form-item>
        <el-form-item label="科室描述" prop="description">
          <el-input v-model="departmentForm.description" type="textarea" placeholder="请输入科室描述"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="departmentDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveDepartment">保存</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 添加/编辑医生对话框 -->
    <el-dialog
      v-model="doctorDialogVisible"
      :title="doctorDialogTitle"
      width="600px"
    >
      <el-form :model="doctorForm" :rules="doctorRules" ref="doctorFormRef">
        <el-form-item label="医生姓名" prop="name">
          <el-input v-model="doctorForm.name" placeholder="请输入医生姓名"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="doctorForm.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input v-model.number="doctorForm.age" type="number" placeholder="请输入年龄"></el-input>
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="doctorForm.phone" placeholder="请输入联系电话"></el-input>
        </el-form-item>
        <el-form-item label="职称" prop="title">
          <el-input v-model="doctorForm.title" placeholder="请输入职称"></el-input>
        </el-form-item>
        <el-form-item label="所属科室" prop="department_id">
          <el-select v-model="doctorForm.department_id" placeholder="请选择科室">
            <el-option
              v-for="dept in departments"
              :key="dept.id"
              :label="dept.name"
              :value="dept.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="医生简介" prop="introduction">
          <el-input v-model="doctorForm.introduction" type="textarea" placeholder="请输入医生简介"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="doctorDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveDoctor">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const activeTab = ref('departments')
const departments = ref([])
const doctors = ref([])
const allAppointments = ref([])

// 科室对话框
const departmentDialogVisible = ref(false)
const departmentDialogTitle = ref('添加科室')
const departmentForm = ref({
  id: '',
  name: '',
  description: ''
})
const departmentFormRef = ref(null)

// 医生对话框
const doctorDialogVisible = ref(false)
const doctorDialogTitle = ref('添加医生')
const doctorForm = ref({
  id: '',
  name: '',
  gender: '男',
  age: '',
  phone: '',
  title: '',
  department_id: '',
  introduction: ''
})
const doctorFormRef = ref(null)

// 验证规则
const departmentRules = {
  name: [
    { required: true, message: '请输入科室名称', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入科室描述', trigger: 'blur' }
  ]
}

const doctorRules = {
  name: [
    { required: true, message: '请输入医生姓名', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  age: [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    { type: 'number', min: 1, max: 100, message: '年龄必须在 1-100 之间', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' }
  ],
  title: [
    { required: true, message: '请输入职称', trigger: 'blur' }
  ],
  department_id: [
    { required: true, message: '请选择所属科室', trigger: 'change' }
  ],
  introduction: [
    { required: true, message: '请输入医生简介', trigger: 'blur' }
  ]
}

// 获取科室列表
const getDepartments = async () => {
  try {
    const response = await axios.get('/api/department/list')
    if (response.code === 200) {
      departments.value = response.data
    }
  } catch (error) {
    console.error('获取科室列表失败:', error)
  }
}

// 获取医生列表
const getDoctors = async () => {
  try {
    const response = await axios.get('/api/doctor/list')
    if (response.code === 200) {
      doctors.value = response.data
    }
  } catch (error) {
    console.error('获取医生列表失败:', error)
  }
}

// 获取所有预约列表
const getAppointments = async () => {
  try {
    const response = await axios.get('/api/admin/appointments')
    if (response.code === 200) {
      allAppointments.value = response.data
    }
  } catch (error) {
    console.error('获取预约列表失败:', error)
  }
}

// 显示添加科室对话框
const showAddDepartmentDialog = () => {
  departmentDialogTitle.value = '添加科室'
  departmentForm.value = {
    id: '',
    name: '',
    description: ''
  }
  departmentDialogVisible.value = true
}

// 显示编辑科室对话框
const showEditDepartmentDialog = (department) => {
  departmentDialogTitle.value = '编辑科室'
  departmentForm.value = { ...department }
  departmentDialogVisible.value = true
}

// 保存科室
const saveDepartment = async () => {
  await departmentFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        let response
        if (departmentForm.value.id) {
          // 编辑科室
          response = await axios.put(`/api/department/update/${departmentForm.value.id}`, {
            name: departmentForm.value.name,
            description: departmentForm.value.description
          })
        } else {
          // 添加科室
          response = await axios.post('/api/department/add', {
            name: departmentForm.value.name,
            description: departmentForm.value.description
          })
        }
        if (response.code === 200) {
          ElMessage.success(response.message)
          departmentDialogVisible.value = false
          getDepartments()
        } else {
          ElMessage.error(response.message)
        }
      } catch (error) {
        ElMessage.error('操作失败，请稍后重试')
      }
    }
  })
}

// 删除科室
const deleteDepartment = async (departmentId) => {
  try {
    const response = await axios.delete(`/api/department/delete/${departmentId}`)
    if (response.code === 200) {
      ElMessage.success('删除科室成功')
      getDepartments()
    } else {
      ElMessage.error(response.message)
    }
  } catch (error) {
    ElMessage.error('删除科室失败，请稍后重试')
  }
}

// 显示添加医生对话框
const showAddDoctorDialog = () => {
  doctorDialogTitle.value = '添加医生'
  doctorForm.value = {
    id: '',
    name: '',
    gender: '男',
    age: '',
    phone: '',
    title: '',
    department_id: '',
    introduction: ''
  }
  doctorDialogVisible.value = true
}

// 显示编辑医生对话框
const showEditDoctorDialog = (doctor) => {
  doctorDialogTitle.value = '编辑医生'
  doctorForm.value = { ...doctor }
  doctorDialogVisible.value = true
}

// 保存医生
const saveDoctor = async () => {
  await doctorFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        let response
        if (doctorForm.value.id) {
          // 编辑医生
          response = await axios.put(`/api/doctor/update/${doctorForm.value.id}`, {
            name: doctorForm.value.name,
            gender: doctorForm.value.gender,
            age: doctorForm.value.age,
            phone: doctorForm.value.phone,
            title: doctorForm.value.title,
            department_id: doctorForm.value.department_id,
            introduction: doctorForm.value.introduction
          })
        } else {
          // 添加医生
          response = await axios.post('/api/doctor/add', {
            name: doctorForm.value.name,
            gender: doctorForm.value.gender,
            age: doctorForm.value.age,
            phone: doctorForm.value.phone,
            title: doctorForm.value.title,
            department_id: doctorForm.value.department_id,
            introduction: doctorForm.value.introduction
          })
        }
        if (response.code === 200) {
          ElMessage.success(response.message)
          doctorDialogVisible.value = false
          getDoctors()
        } else {
          ElMessage.error(response.message)
        }
      } catch (error) {
        ElMessage.error('操作失败，请稍后重试')
      }
    }
  })
}

// 删除医生
const deleteDoctor = async (doctorId) => {
  try {
    const response = await axios.delete(`/api/doctor/delete/${doctorId}`)
    if (response.code === 200) {
      ElMessage.success('删除医生成功')
      getDoctors()
    } else {
      ElMessage.error(response.message)
    }
  } catch (error) {
    ElMessage.error('删除医生失败，请稍后重试')
  }
}

// 更新预约状态
const updateAppointmentStatus = async (appointmentId, status) => {
  try {
    const response = await axios.put(`/api/appointment/update/status/${appointmentId}`, {
      status
    })
    if (response.code === 200) {
      ElMessage.success('更新预约状态成功')
    } else {
      ElMessage.error(response.message)
    }
  } catch (error) {
    ElMessage.error('更新预约状态失败，请稍后重试')
  }
}

// 获取状态类型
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
  getDepartments()
  getDoctors()
  getAppointments()
})
</script>

<style scoped>
.admin-container {
  width: 100%;
}

.admin-card {
  margin-bottom: 20px;
}

.admin-header {
  text-align: center;
  font-size: 18px;
  font-weight: bold;
}

.dialog-footer {
  text-align: right;
}
</style>