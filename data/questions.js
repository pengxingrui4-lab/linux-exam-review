/**
 * 四级与三级通关台 - 双科题库统一注册器
 * 1. window.SUBJECT_CET4  : 🇬🇧 英语四级 · 60天实战开口与考场真题
 * 2. window.SUBJECT_NCRE3 : 🖧 计算机三级 · 网络技术机考全题型
 */
window.SUBJECT_BANKS = [
  window.SUBJECT_CET4,
  window.SUBJECT_NCRE3
].filter(Boolean);
