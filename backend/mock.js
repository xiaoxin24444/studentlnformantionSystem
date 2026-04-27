const http = require('http');
const PORT = 3000;

// 模拟数据
const departments = [
  { id: 1, name: '内科', description: '内科是医学的一个重要分支，主要负责诊断和治疗内脏疾病' },
  { id: 2, name: '外科', description: '外科是医学的一个分支，主要通过手术等方式治疗疾病' },
  { id: 3, name: '儿科', description: '儿科是医学的一个分支，专门负责儿童的健康和疾病治疗' },
  { id: 4, name: '妇产科', description: '妇产科是医学的一个分支，专门负责女性生殖系统的健康和疾病治疗' },
  { id: 5, name: '皮肤科', description: '皮肤科是医学的一个分支，专门负责皮肤疾病的诊断和治疗' }
];

const doctors = [
  { id: 1, name: '张医生', gender: '男', age: 45, phone: '13800138001', title: '主任医师', department_id: 1, department_name: '内科', introduction: '张医生拥有20年临床经验，擅长各种内科疾病的诊断和治疗' },
  { id: 2, name: '李医生', gender: '女', age: 38, phone: '13900139002', title: '副主任医师', department_id: 2, department_name: '外科', introduction: '李医生擅长各种外科手术，经验丰富' },
  { id: 3, name: '王医生', gender: '男', age: 42, phone: '13700137003', title: '主治医师', department_id: 3, department_name: '儿科', introduction: '王医生专门从事儿科工作，对儿童疾病有深入研究' },
  { id: 4, name: '赵医生', gender: '女', age: 40, phone: '13600136004', title: '主任医师', department_id: 4, department_name: '妇产科', introduction: '赵医生擅长妇产科各种疾病的诊断和治疗' },
  { id: 5, name: '钱医生', gender: '男', age: 35, phone: '13500135005', title: '主治医师', department_id: 5, department_name: '皮肤科', introduction: '钱医生专门从事皮肤科工作，对各种皮肤疾病有丰富的治疗经验' }
];

const appointments = [
  { id: 1, user_id: 1, user_name: '张三', doctor_id: 1, doctor_name: '张医生', department_name: '内科', appointment_date: '2026-04-25', appointment_time: '09:00-09:30', status: '待确认' },
  { id: 2, user_id: 1, user_name: '张三', doctor_id: 2, doctor_name: '李医生', department_name: '外科', appointment_date: '2026-04-26', appointment_time: '14:00-14:30', status: '已确认' }
];

// 处理请求
const handleRequest = (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // 处理 OPTIONS 请求
  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    res.end();
    return;
  }

  // 解析请求路径
  const url = req.url;
  console.log(`Received request: ${req.method} ${url}`);

  // 测试接口
  if (url === '/api/test') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: 'success', data: { message: '测试接口正常' } }));
    return;
  }

  // 科室列表
  if (url === '/api/department/list') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: 'success', data: departments }));
    return;
  }

  // 医生列表
  if (url === '/api/doctor/list') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: 'success', data: doctors }));
    return;
  }

  // 医生详情
  const doctorDetailMatch = url.match(/\/api\/doctor\/detail\/(\d+)/);
  if (doctorDetailMatch) {
    const doctorId = parseInt(doctorDetailMatch[1]);
    const doctor = doctors.find(d => d.id === doctorId);
    if (doctor) {
      res.statusCode = 200;
      res.end(JSON.stringify({ code: 200, message: 'success', data: doctor }));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ code: 404, message: '医生不存在' }));
    }
    return;
  }

  // 用户预约列表
  if (url === '/api/appointment/user/list') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: 'success', data: appointments }));
    return;
  }

  // 管理员预约列表
  if (url === '/api/admin/appointments') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: 'success', data: appointments }));
    return;
  }

  // 登录接口
  if (url === '/api/user/login' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const data = JSON.parse(body);
      if (data.username === 'test' && data.password === '123456') {
        res.statusCode = 200;
        res.end(JSON.stringify({ 
          code: 200, 
          message: '登录成功', 
          data: { 
            token: 'mock-token', 
            user: { id: 1, username: 'test', name: '测试用户' } 
          } 
        }));
      } else {
        res.statusCode = 400;
        res.end(JSON.stringify({ code: 400, message: '用户名或密码错误' }));
      }
    });
    return;
  }

  // 注册接口
  if (url === '/api/user/register' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      res.statusCode = 200;
      res.end(JSON.stringify({ code: 200, message: '注册成功' }));
    });
    return;
  }

  // 创建预约
  if (url === '/api/appointment/create' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      res.statusCode = 200;
      res.end(JSON.stringify({ code: 200, message: '预约成功' }));
    });
    return;
  }

  // 取消预约
  const cancelMatch = url.match(/\/api\/appointment\/cancel\/(\d+)/);
  if (cancelMatch && req.method === 'PUT') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: '取消预约成功' }));
    return;
  }

  // 更新预约状态
  const updateStatusMatch = url.match(/\/api\/appointment\/update\/status\/(\d+)/);
  if (updateStatusMatch && req.method === 'PUT') {
    res.statusCode = 200;
    res.end(JSON.stringify({ code: 200, message: '更新预约状态成功' }));
    return;
  }

  // 管理员登录
  if (url === '/api/admin/login' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const data = JSON.parse(body);
      if (data.username === 'admin' && data.password === '123456') {
        res.statusCode = 200;
        res.end(JSON.stringify({ 
          code: 200, 
          message: '登录成功', 
          data: { 
            token: 'admin-token', 
            admin: { id: 1, username: 'admin', name: '管理员' } 
          } 
        }));
      } else {
        res.statusCode = 400;
        res.end(JSON.stringify({ code: 400, message: '用户名或密码错误' }));
      }
    });
    return;
  }

  // 其他接口
  res.statusCode = 404;
  res.end(JSON.stringify({ code: 404, message: '接口不存在' }));
};

// 创建服务器
const server = http.createServer(handleRequest);

// 启动服务器
server.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
});

console.log('Mock backend server started');
