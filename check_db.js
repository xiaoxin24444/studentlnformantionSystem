const mysql = require('mysql2/promise');

(async () => {
  try {
    // 连接数据库
    const pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: '123456',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    
    console.log('正在检查数据库状态...');
    
    // 检查数据库是否存在
    const [dbResult] = await pool.execute('SHOW DATABASES LIKE ?', ['hospital_appointment_system']);
    
    if (dbResult.length > 0) {
      console.log('✓ 数据库存在');
      
      // 连接到数据库
      const [conn] = await pool.getConnection();
      await conn.changeUser({ database: 'hospital_appointment_system' });
      
      // 检查users表是否存在
      const [tableResult] = await conn.execute('SHOW TABLES LIKE ?', ['users']);
      if (tableResult.length > 0) {
        console.log('✓ users表存在');
      } else {
        console.log('✗ users表不存在');
      }
      
      conn.release();
    } else {
      console.log('✗ 数据库不存在');
      console.log('需要创建数据库和表结构');
    }
    
    await pool.end();
  } catch (err) {
    console.error('数据库操作失败:', err.message);
  }
})();