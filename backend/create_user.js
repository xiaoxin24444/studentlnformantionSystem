const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

// 生成用户账号
async function createUser() {
  try {
    // 连接数据库
    const pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: '123456',
      database: 'hospital_appointment_system',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    
    console.log('正在生成用户账号...');
    
    // 生成用户数据
    const userData = {
      username: 'user' + Math.floor(Math.random() * 10000),
      password: '123456', // 默认密码
      name: '测试用户',
      gender: '男',
      age: 30,
      phone: '138' + Math.floor(Math.random() * 100000000),
      id_card: '110101' + Math.floor(Math.random() * 1000000000000)
    };
    
    // 密码加密
    const hashedPassword = bcrypt.hashSync(userData.password, 10);
    
    // 插入用户数据
    await pool.execute(
      'INSERT INTO users (username, password, name, gender, age, phone, id_card) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userData.username, hashedPassword, userData.name, userData.gender, userData.age, userData.phone, userData.id_card]
    );
    
    console.log('✓ 用户账号生成成功！');
    console.log('账号信息:');
    console.log('用户名:', userData.username);
    console.log('密码:', userData.password);
    console.log('姓名:', userData.name);
    console.log('性别:', userData.gender);
    console.log('年龄:', userData.age);
    console.log('手机号:', userData.phone);
    console.log('身份证号:', userData.id_card);
    
    await pool.end();
  } catch (error) {
    console.error('✗ 用户账号生成失败:', error.message);
    console.log('可能的原因:');
    console.log('1. 数据库未创建或连接失败');
    console.log('2. 表结构不存在');
    console.log('3. 用户名或身份证号已存在');
  }
}

createUser();