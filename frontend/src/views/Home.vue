<template>
  <div class="home-container">
    <el-carousel :interval="5000" type="card" height="400px">
      <el-carousel-item v-for="item in carouselItems" :key="item.id">
        <div class="carousel-item" :style="{ backgroundImage: `url(${item.image})` }">
          <div class="carousel-content">
            <h2>{{ item.title }}</h2>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>
    
    <div class="home-content">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-card class="home-card">
            <template #header>
              <div class="card-header">
                <span>科室导航</span>
              </div>
            </template>
            <el-menu
              :default-active="activeDepartment"
              class="department-menu"
              @select="navigateToDepartment"
            >
              <el-menu-item v-for="dept in departments" :key="dept.id" :index="dept.id.toString()">
                {{ dept.name }}
              </el-menu-item>
            </el-menu>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card class="home-card">
            <template #header>
              <div class="card-header">
                <span>预约流程</span>
              </div>
            </template>
            <div class="process-steps">
              <div class="step-item">
                <div class="step-number">1</div>
                <div class="step-content">
                  <h3>注册登录</h3>
                  <p>注册并登录医院挂号系统</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <div class="step-content">
                  <h3>选择科室</h3>
                  <p>根据病情选择相应的科室</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <div class="step-content">
                  <h3>选择医生</h3>
                  <p>浏览医生信息并选择合适的医生</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">4</div>
                <div class="step-content">
                  <h3>预约挂号</h3>
                  <p>选择就诊时间并完成预约</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">5</div>
                <div class="step-content">
                  <h3>就诊</h3>
                  <p>按照预约时间到医院就诊</p>
                </div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card class="home-card">
            <template #header>
              <div class="card-header">
                <span>医院公告</span>
              </div>
            </template>
            <div class="announcements">
              <el-timeline>
                <el-timeline-item
                  v-for="announcement in announcements"
                  :key="announcement.id"
                  :timestamp="announcement.date"
                  placement="top"
                >
                  <el-card>
                    <h3>{{ announcement.title }}</h3>
                    <p>{{ announcement.content }}</p>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const activeDepartment = ref('')
const departments = ref([
  { id: 1, name: '内科' },
  { id: 2, name: '外科' },
  { id: 3, name: '儿科' },
  { id: 4, name: '妇产科' },
  { id: 5, name: '皮肤科' }
])

const carouselItems = ref([
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hospital%20building%20modern%20clean%20environment&image_size=landscape_16_9',
    title: '欢迎使用医院挂号系统',
    description: '便捷、高效的在线挂号服务'
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=doctor%20team%20professional%20medical%20staff&image_size=landscape_16_9',
    title: '专业医疗团队',
    description: '经验丰富的医生为您提供优质服务'
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hospital%20waiting%20room%20comfortable%20modern&image_size=landscape_16_9',
    title: '舒适就诊环境',
    description: '温馨舒适的就诊环境，让您安心就医'
  }
])

const announcements = ref([
  {
    id: 1,
    title: '医院放假通知',
    content: '五一期间医院正常营业，具体门诊时间请查看排班表。',
    date: '2026-04-20'
  },
  {
    id: 2,
    title: '新增专家门诊',
    content: '我院新增心血管专家门诊，每周一、三、五上午开诊。',
    date: '2026-04-15'
  },
  {
    id: 3,
    title: '系统升级通知',
    content: '系统将于4月25日凌晨进行升级维护，届时可能暂时无法访问。',
    date: '2026-04-10'
  }
])

const navigateToDepartment = (departmentId) => {
  router.push(`/doctor/list?department_id=${departmentId}`)
}
</script>

<style scoped>
.home-container {
  width: 100%;
  height: 100%;
}

.carousel-item {
  height: 100%;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.carousel-content {
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.carousel-content h2 {
  font-size: 32px;
  margin-bottom: 10px;
}

.carousel-content p {
  font-size: 18px;
}

.home-content {
  margin-top: 20px;
}

.home-card {
  margin-bottom: 20px;
}

.card-header {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
}

.department-menu {
  width: 100%;
}

.process-steps {
  margin-top: 10px;
}

.step-item {
  display: flex;
  margin-bottom: 15px;
}

.step-number {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: #1976D2;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
}

.step-content h3 {
  font-size: 14px;
  margin: 0 0 5px 0;
}

.step-content p {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.announcements {
  max-height: 400px;
  overflow-y: auto;
}
</style>