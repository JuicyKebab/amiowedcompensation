# Mini PC auto-publish

Merge to `main` goes live within about 5 minutes, and new news posts are sent to IndexNow.

Setup (once):
1. `sudo useradd -m amiowed && sudo git clone https://github.com/JuicyKebab/amiowedcompensation /opt/amiowedcompensation && sudo chown -R amiowed: /opt/amiowedcompensation`
2. `/etc/amiowed.env` (chmod 600): `CLOUDFLARE_API_TOKEN=...` and `CLOUDFLARE_ACCOUNT_ID=...` (token needs Workers edit rights). Also set `NEXT_PUBLIC_SITE_URL=https://amiowedcompensation.com` if the build needs it.
3. `sudo cp deploy/amiowed-autopublish.* /etc/systemd/system/ && sudo systemctl enable --now amiowed-autopublish.timer`
4. Logs: `journalctl -u amiowed-autopublish`.

IndexNow key files live in `public/` (`27b337cb940f4e7fa3bc1981827950a7.txt`). Override with `INDEXNOW_KEY` if you switch keys.
Merging stays manual: the daily news routine only opens a PR.
