// 统一响应格式
const wrapResponse = (code = 200, message = 'success', data = {}) => {
  return {
    code,
    message,
    data
  };
};

module.exports = {
  wrapResponse
};