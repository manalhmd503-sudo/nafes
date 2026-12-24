// مشغّل برنامج الواتساب: إذا تحديث جديد ما قدر يشتغل 3 مرات، يرجّع النسخة السابقة لحاله
const fs = require('fs');
try {
  if (fs.existsSync('update.json')) {
    const u = JSON.parse(fs.readFileSync('update.json', 'utf8')); u.tries = (u.tries || 0) + 1;
    if (u.tries > 3 && fs.existsSync('send.prev.js')) {
      fs.copyFileSync('send.prev.js', 'send.js'); fs.unlinkSync('update.json'); fs.writeFileSync('rolledback.txt', String(Date.now()));
      console.log('التحديث ما اشتغل، رجعنا للنسخة السابقة');
    } else fs.writeFileSync('update.json', JSON.stringify(u));
  }
} catch (e) { console.log('run:', e.message); }
require('./send.js');
