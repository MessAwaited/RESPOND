# Публикация на GitHub Pages

1. Замените `<YOUR_GITHUB_USERNAME>` и `<YOUR_REPO_NAME>` в файлах `package.json` и `vite.config.ts` на свои значения.
2. Инициализируйте git-репозиторий (если ещё не инициализирован):
   ```sh
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO_NAME>.git
   git push -u origin main
   ```
3. Для публикации выполните:
   ```sh
   npm run deploy
   ```
4. После деплоя сайт будет доступен по адресу:
   https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_REPO_NAME>/

## Важно
- Для корректной работы роутинга используйте HashRouter или настройте 404.html для SPA.
- Если структура или имя репозитория изменятся — обновите base и homepage.
