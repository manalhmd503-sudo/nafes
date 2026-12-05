/* إعدادات Firebase لموقع نافس للترفيه (هذه القيم عامة وآمنة للنشر).
   اكتب إيميلات الإدارة في admins، ونفس الإيميلات في ملف firestore.rules. */
window.NAFES_FB = {
  config: {
    apiKey: "AIzaSyBA9v9G9VSXovQOl21wF5kDc_6_mFm0Lkk",
    authDomain: "nafes-980b6.firebaseapp.com",
    projectId: "nafes-980b6",
    storageBucket: "nafes-980b6.firebasestorage.app",
    messagingSenderId: "62008138034",
    appId: "1:62008138034:web:89ee69b9f75a0bfbd09f2b"
  },
  admins: ["manalhmd503@gmail.com"],
  /* رابط Apps Script (Web app) لإرسال الحجوزات للشيت وواتساب. اتركه فارغًا لإيقاف الميزة */
  hook: "https://script.google.com/macros/s/AKfycbxiknXghdLrgBcbpJVvYccX4t-LyK4LlnW0-TCGrHyJG3w5TSDeGUwe1G5pxvOM5QNMdQ/exec"
};
