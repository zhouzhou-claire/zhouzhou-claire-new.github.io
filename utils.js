/**
 * 显示状态消息
 * @param {string} text - 消息内容
 * @param {boolean} isError - 是否为错误消息
 * @param {string} elementId - 消息元素ID
 */
function showMessage(text, isError = false, elementId = 'statusMessage') {
  const messageEl = document.getElementById(elementId);
  if (messageEl) { // 仅在浏览器环境有DOM时执行
    messageEl.textContent = text;
    messageEl.className = `status-message ${isError ? 'error' : 'success'}`;
    
    // 3秒后自动隐藏
    setTimeout(() => {
      messageEl.className = 'status-message';
    }, 3000);
  }
}

/**
 * 清除指定表单区域的内容
 * @param {string} formId - 表单区域ID
 */
function clearSpecificForm(formId) {
  if (typeof document !== 'undefined') { // 仅在浏览器环境执行
    const form = document.getElementById(formId);
    if (form) {
      const inputs = form.querySelectorAll('input');
      inputs.forEach(input => {
        input.value = '';
      });
    }
  }
}

// 兼容Node.js和浏览器环境的导出方式
if (typeof module !== 'undefined' && module.exports) {
  // Node.js环境导出
  module.exports = {
    showMessage,
    clearSpecificForm
  };
} else {
  // 浏览器环境挂载到window
  window.utils = {
    showMessage,
    clearSpecificForm
  };
}
