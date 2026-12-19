/**
 * 三科考点通关台 - 题库注册聚合器
 * 包含：《路由与交换技术》(300题) + 《密码学与网络安全》(123题) + 《Web程序设计》(210题)，共 633 题
 */
window.SUBJECT_BANKS = [
  window.SUBJECT_NETWORK,
  window.SUBJECT_CRYPTO,
  window.SUBJECT_WEB
].filter(Boolean);
