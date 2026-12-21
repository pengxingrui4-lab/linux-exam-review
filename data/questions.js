/**
 * 双科考点通关台 - 题库注册聚合器（已摘除考完的路由交换，保留 Web程序设计 210题 + 密码学与网络安全 123题）
 */
window.SUBJECT_BANKS = [
  window.SUBJECT_WEB,
  window.SUBJECT_CRYPTO
].filter(Boolean);
