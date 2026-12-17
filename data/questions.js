/**
 * 双科考点通关台 - 题库注册聚合器
 * 包含：《路由与交换技术》(123题) + 《密码学与网络安全》(123题)，共 246 题
 */
window.SUBJECT_BANKS = [
  window.SUBJECT_NETWORK,
  window.SUBJECT_CRYPTO
].filter(Boolean);
