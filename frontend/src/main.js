import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import axios from 'axios'

// 模拟数据
const mockData = {
  departments: [
    { id: 1, name: '内科', description: '内科是医学的一个重要分支，主要负责诊断和治疗内脏疾病' },
    { id: 2, name: '外科', description: '外科是医学的一个分支，主要通过手术等方式治疗疾病' },
    { id: 3, name: '儿科', description: '儿科是医学的一个分支，专门负责儿童的健康和疾病治疗' },
    { id: 4, name: '妇产科', description: '妇产科是医学的一个分支，专门负责女性生殖系统的健康和疾病治疗' },
    { id: 5, name: '皮肤科', description: '皮肤科是医学的一个分支，专门负责皮肤疾病的诊断和治疗' }
  ],
  doctors: [
    { id: 1, name: '张医生', gender: '男', age: 45, phone: '13800138001', title: '主任医师', department_id: 1, department_name: '内科', introduction: '张医生拥有20年临床经验，擅长各种内科疾病的诊断和治疗' },
    { id: 2, name: '李医生', gender: '女', age: 38, phone: '13900139002', title: '副主任医师', department_id: 2, department_name: '外科', introduction: '李医生擅长各种外科手术，经验丰富' },
    { id: 3, name: '王医生', gender: '男', age: 42, phone: '13700137003', title: '主治医师', department_id: 3, department_name: '儿科', introduction: '王医生专门从事儿科工作，对儿童疾病有深入研究' },
    { id: 4, name: '赵医生', gender: '女', age: 40, phone: '13600136004', title: '主任医师', department_id: 4, department_name: '妇产科', introduction: '赵医生擅长妇产科各种疾病的诊断和治疗' },
    { id: 5, name: '钱医生', gender: '男', age: 35, phone: '13500135005', title: '主治医师', department_id: 5, department_name: '皮肤科', introduction: '钱医生专门从事皮肤科工作，对各种皮肤疾病有丰富的治疗经验' }
  ],
  appointments: [
    { id: 1, user_id: 1, user_name: '张三', doctor_id: 1, doctor_name: '张医生', title: '主任医师', department_name: '内科', appointment_date: '2026-04-25', appointment_time: '09:00-09:30', status: '待确认' },
    { id: 2, user_id: 1, user_name: '张三', doctor_id: 2, doctor_name: '李医生', title: '副主任医师', department_name: '外科', appointment_date: '2026-04-26', appointment_time: '14:00-14:30', status: '已确认' }
  ]
}

// 配置 axios 拦截器，使用模拟数据
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 模拟响应
axios.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    // 模拟 API 响应
    const url = error.config.url
    console.log('Mocking API response for:', url)
    
    // 科室列表
    if (url.includes('/api/department/list')) {
      return Promise.resolve({ code: 200, message: 'success', data: mockData.departments })
    }
    
    // 医生列表
    if (url.includes('/api/doctor/list')) {
      return Promise.resolve({ code: 200, message: 'success', data: mockData.doctors })
    }
    
    // 医生详情
    if (url.includes('/api/doctor/detail/')) {
      const doctorId = parseInt(url.split('/').pop())
      const doctor = mockData.doctors.find(d => d.id === doctorId)
      if (doctor) {
        return Promise.resolve({ code: 200, message: 'success', data: doctor })
      } else {
        return Promise.resolve({ code: 404, message: '医生不存在' })
      }
    }
    
    // 用户预约列表
    if (url.includes('/api/appointment/user/list')) {
      return Promise.resolve({ code: 200, message: 'success', data: mockData.appointments })
    }
    
    // 管理员预约列表
    if (url.includes('/api/admin/appointments')) {
      return Promise.resolve({ code: 200, message: 'success', data: mockData.appointments })
    }
    
    // 登录
    if (url.includes('/api/user/login') && error.config.method === 'post') {
      const data = JSON.parse(error.config.data)
      if (data.username === 'test' && data.password === '123456') {
        return Promise.resolve({ 
          code: 200, 
          message: '登录成功', 
          data: { 
            token: 'mock-token', 
            user: { id: 1, username: 'test', name: '测试用户' } 
          } 
        })
      } else {
        return Promise.resolve({ code: 400, message: '用户名或密码错误' })
      }
    }
    
    // 注册
    if (url.includes('/api/user/register') && error.config.method === 'post') {
      return Promise.resolve({ code: 200, message: '注册成功' })
    }
    
    // 创建预约
    if (url.includes('/api/appointment/create') && error.config.method === 'post') {
      return Promise.resolve({ code: 200, message: '预约成功' })
    }
    
    // 取消预约
    if (url.includes('/api/appointment/cancel/') && error.config.method === 'put') {
      return Promise.resolve({ code: 200, message: '取消预约成功' })
    }
    
    // 更新预约状态
    if (url.includes('/api/appointment/update/status/') && error.config.method === 'put') {
      return Promise.resolve({ code: 200, message: '更新预约状态成功' })
    }
    
    // 管理员登录
    if (url.includes('/api/admin/login') && error.config.method === 'post') {
      const data = JSON.parse(error.config.data)
      if (data.username === 'admin' && data.password === '123456') {
        return Promise.resolve({ 
          code: 200, 
          message: '登录成功', 
          data: { 
            token: 'admin-token', 
            admin: { id: 1, username: 'admin', name: '管理员' } 
          } 
        })
      } else {
        return Promise.resolve({ code: 400, message: '用户名或密码错误' })
      }
    }
    
    // 测试接口
    if (url.includes('/api/test')) {
      return Promise.resolve({ code: 200, message: 'success', data: { message: '测试接口正常' } })
    }
    
    return Promise.reject(error)
  }
)

const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.mount('#app')