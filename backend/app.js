// 测试基本运行
console.log('Starting backend server...');

try {
  const express = require('express');
  console.log('Express loaded successfully');
  
  const cors = require('cors');
  console.log('CORS loaded successfully');
  
  const userRouter = require('./routes/user');
  console.log('User router loaded successfully');
  
  const doctorRouter = require('./routes/doctor');
  console.log('Doctor router loaded successfully');
  
  const departmentRouter = require('./routes/department');
  console.log('Department router loaded successfully');
  
  const appointmentRouter = require('./routes/appointment');
  console.log('Appointment router loaded successfully');
  
  const adminRouter = require('./routes/admin');
  console.log('Admin router loaded successfully');
  
  const app = express();
  const PORT = 3000;
  
  // 中间件
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  
  // 路由
  app.use('/api/user', userRouter);
  app.use('/api/doctor', doctorRouter);
  app.use('/api/department', departmentRouter);
  app.use('/api/appointment', appointmentRouter);
  app.use('/api/admin', adminRouter);
  
  // 测试接口
  app.get('/api/test', (req, res) => {
    res.json({ code: 200, message: 'success', data: { message: '测试接口正常' } });
  });
  
  // 启动服务器
  app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
  });
  
  module.exports = app;
} catch (error) {
  console.error('Error starting server:', error);
  process.exit(1);
}