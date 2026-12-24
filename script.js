// تحديث سنة حقوق النشر تلقائياً
document.getElementById('year').textContent = new Date().getFullYear();

// بطاقات التحميل تستخدم روابط توضيحية حتى تضيف روابط ملفاتك الحقيقية.
document.querySelectorAll('.download-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') === '#contact') {
      event.preventDefault();
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
  });
});
