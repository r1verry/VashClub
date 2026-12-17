# VASH BARBER CLUB

Локально (Node 20+): `npm install`, потім `npm run dev`. Перевірка: `npm run build`.

## Заміна файлів у репозиторії
1. `git clone https://github.com/r1verry/VashBarberClub.git`
2. У папці репозиторію: `git rm -r .`
3. Скопіюйте туди вміст папки `vash` з архіву (разом із прихованими `.github` і `.gitignore`).
4. `git add -A && git commit -m "Redesign" && git push origin main`
5. GitHub: Settings → Pages → Source: GitHub Actions. Стан збірки видно у вкладці Actions.

## Замінити перед реальним використанням
Усе в `src/site.config.ts`: телефон, WhatsApp, адреса, mapQuery, графік, соцмережі, відгуки, послуги й ціни, майстри, фото. Потім `demo: false`.
Історія та тексти відгуків: `src/i18n/uk.ts` і `en.ts`.
