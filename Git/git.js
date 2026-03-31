/* cspell: disable */


/*      Базовые

# Проверить статус
  git status

# Посмотреть историю коммитов
  git log
  git log --oneline

# Добавить все изменения
  git add .

# Добавить конкретный файл
  git add filename.js

# Сделать коммит
  git commit -m "сообщение коммита"

# Отправить изменения в удаленный репозиторий
  git push

# Получить изменения из удаленного репозитория
  git pull

# Обновить main без мержа
git fetch origin main

*/


/*                  Ветки (Branches)

# Посмотреть все ветки
  git branch

# Создать новую ветку
  git branch feature/new-feature

# Переключиться на ветку
  git checkout feature/new-feature

# Создать и переключиться сразу
  git checkout -b feature/new-feature

# Удалить ветку
  git branch -d feature/old-branch




*/


/*        Merge & Pull Requests

# Переключиться на main
  git checkout main

# Забрать свежие изменения
  git pull origin main   # = git fetch + git merge main

# Вернуться в свою ветку
  git checkout feature/my-task

  main:     A---B---C
                \
  feature:       D---E

# Влить main в свою ветку (чтобы решить конфликты)
  git merge main

  main:     A---B---C
                \   \
  feature:       D---E---F

  Где F - новый commit-merge

# Или через rebase (более чистая история)
  git rebase main

  main:     A---B---C
                      \
  feature:             D'---E'

  Что происходит:
    - Ваши коммиты "перемещаются" на вершину main
    - Создаются новые коммиты (с другими хешами)
    - История становится линейной

  Когда использовать rebase:
    - Для личных веток перед мержем в main
    - Когда хотите чистую историю
    - Перед созданием pull request

*/


/*  🆘 Спасательные команды

# Отменить изменения в конкретном файле
git checkout -- filename.js

# Отменить все незакоммиченные изменения
git reset --hard

# Отменить последний коммит (но сохранить изменения)
git reset --soft HEAD~1

# Отменить последний коммит полностью
git reset --hard HEAD~1



*/




/*        Временное сохранение

# Временно спрятать изменения
git stash

# Посмотреть список stash
git stash list

# Вернуть спрятанные изменения
git stash pop

*/


/*      🔧 Pекомендуемый workflow:

# Начало дня
git checkout main
git pull origin main
git checkout my-feature
git rebase main
# ↑ решаем конфликты здесь ОДИН РАЗ

# Работаем...
git add .
git commit -m "feat: something"

# Конец дня
git fetch origin main
git rebase origin/main
# ↑ если main обновился за день
git push --force-with-lease

*/