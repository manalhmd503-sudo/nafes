#!/usr/bin/env bash
# يحفظ رابط السكربت ومفتاح الإرسال في السيرفر. المفتاح ما يظهر على الشاشة.
set -euo pipefail
cd /opt/nafes-wa
read -rp "HOOK_URL (/exec): " H
read -rsp "SENDER_KEY (hidden): " K; echo
umask 077
printf 'HOOK_URL=%s\nSENDER_KEY=%s\nCHROME_PATH=/usr/bin/google-chrome\n' "$H" "$K" > config.txt
chown nafeswa:nafeswa config.txt
echo "KEY-SAVED (${#K} chars)"
