# Docker React Counter

## Описание

Простое React-приложение — счётчик кликов с кнопками +1, -1, Reset.  
Собран в Docker-образ с использованием многоступенчатой сборки (multi-stage build).

![Скриншот приложения](screenshot.png)

## Требования

- Docker Desktop установлен и запущен
- Порт 8080 свободен

## Сборка образа

```bash
docker build -t counter-app:latest .