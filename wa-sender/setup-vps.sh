#!/usr/bin/env bash
# تجهيز برنامج إرسال واتساب نافس على سيرفر Ubuntu مشترك مع مواقع ثانية.
# ما يحدّث الحزم الموجودة، وما يعيد تشغيل أي خدمة، ويشتغل بمستخدم معزول اسمه nafeswa.
set -euo pipefail
DIR=/opt/nafes-wa
RAW=https://raw.githubusercontent.com/manalhmd503-sudo/nafes/main/wa-sender
export DEBIAN_FRONTEND=noninteractive NEEDRESTART_SUSPEND=1 NEEDRESTART_MODE=l
[ "$(id -u)" -eq 0 ] || { echo "شغّله بمستخدم root"; exit 1; }
command -v node >/dev/null && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 18 ] || { echo "يحتاج Node.js 18 أو أحدث"; exit 1; }

echo "== 1/4 Chrome"
if ! command -v google-chrome >/dev/null; then
  T=$(mktemp -d); chmod 755 "$T"
  curl -fsSL https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb -o "$T/chrome.deb"
  apt-get update -qq
  apt-get install -y -qq --no-upgrade --no-install-recommends "$T/chrome.deb" fonts-noto-core
  rm -rf "$T"
fi

echo "== 2/4 user + files"
id nafeswa >/dev/null 2>&1 || useradd --system --home-dir "$DIR" --shell /usr/sbin/nologin nafeswa
mkdir -p "$DIR"; cd "$DIR"
curl -fsSL "$RAW/send.js" -o send.js
curl -fsSL "$RAW/run.js" -o run.js
curl -fsSL "$RAW/package.json" -o package.json
chown -R nafeswa:nafeswa "$DIR"; chmod 700 "$DIR"

echo "== 3/4 npm"
runuser -u nafeswa -- env HOME="$DIR" PUPPETEER_SKIP_DOWNLOAD=1 PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1 npm install --omit=dev --no-audit --no-fund --loglevel=error

echo "== 4/4 service (not started)"
cat > /etc/systemd/system/nafes-wa.service <<UNIT
[Unit]
Description=Nafes WhatsApp sender
After=network-online.target
Wants=network-online.target
[Service]
User=nafeswa
WorkingDirectory=$DIR
Environment=HOME=$DIR
ExecStart=$(command -v node) run.js
Restart=always
RestartSec=20
MemoryMax=2G
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
echo "INSTALL-OK"
