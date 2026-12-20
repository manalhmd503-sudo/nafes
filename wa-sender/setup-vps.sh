#!/usr/bin/env bash
# تجهيز برنامج إرسال واتساب نافس على سيرفر Ubuntu (Hostinger VPS)
# التشغيل:  bash <(curl -fsSL https://raw.githubusercontent.com/manalhmd503-sudo/nafes/main/wa-sender/setup-vps.sh)
set -e
DIR=/opt/nafes-wa
RAW=https://raw.githubusercontent.com/manalhmd503-sudo/nafes/main/wa-sender
SUDO=""; [ "$(id -u)" -ne 0 ] && SUDO="sudo"

echo "== 1/5 تحديث النظام وتنزيل المتطلبات"
$SUDO apt-get update -y
$SUDO apt-get install -y curl ca-certificates gnupg wget fonts-noto-core

echo "== 2/5 Node.js 20"
if ! command -v node >/dev/null || [ "$(node -v | cut -c2- | cut -d. -f1)" -lt 18 ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | $SUDO -E bash -
  $SUDO apt-get install -y nodejs
fi

echo "== 3/5 Google Chrome"
if ! command -v google-chrome >/dev/null; then
  wget -q -O /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  $SUDO apt-get install -y /tmp/chrome.deb
  rm -f /tmp/chrome.deb
fi

echo "== 4/5 ملفات البرنامج"
$SUDO mkdir -p "$DIR" && $SUDO chown "$(id -u):$(id -g)" "$DIR" && cd "$DIR"
curl -fsSL "$RAW/send.js" -o send.js
curl -fsSL "$RAW/package.json" -o package.json
npm install --omit=dev --no-audit --no-fund
$SUDO npm install -g pm2 >/dev/null

if [ ! -f config.txt ]; then
  echo
  read -rp "الصق رابط السكربت (ينتهي بـ /exec): " HOOK
  read -rsp "اكتب مفتاح الإرسال SENDER_KEY (ما يظهر وأنت تكتب): " KEY; echo
  printf 'HOOK_URL=%s\nSENDER_KEY=%s\nCHROME_PATH=/usr/bin/google-chrome\n' "$HOOK" "$KEY" > config.txt
  chmod 600 config.txt
fi

echo "== 5/5 جاهز"
echo
echo "الخطوة الجاية: شغّل الأمر التالي وامسح الباركود من واتساب (الأجهزة المرتبطة):"
echo "   cd $DIR && node send.js"
echo "إذا طلع «جاهز» اضغط Ctrl+C، وبعدها شغّله دايم بالأمر:"
echo "   cd $DIR && pm2 start send.js --name nafes-wa && pm2 save && pm2 startup"
