# Планировщик занятий

[![CI](https://github.com/frozekR/mai-pr2-cicd/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/frozekR/mai-pr2-cicd/actions/workflows/main.yml)

Практическая работа № 2. Модуль вычисляет суммарное время занятий в минутах.

## Запуск

Нужен Node.js 22. Дополнительные зависимости не требуются.

```sh
node -e "console.log(require('./plan').minutes([25, 30]))"
npm test
npm run docs
```

Два занятия по 25 и 30 минут занимают 55 минут.

## Непрерывная интеграция

При каждом push и запросе на слияние в main GitHub Actions запускает тесты,
извлекает описания функций из комментариев @api и сохраняет API.md
в артефакте planner-api. Документацию также можно прочитать в сводке запуска.
Для тегов вида v1.0.0 дополнительно собирается архив planner-release.
