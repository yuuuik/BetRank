# Картинки игр, провайдеров и казино

Все картинки лежат в `public/img/{games,providers,casinos}` в формате WebP
(обложки игр 400px, ~13 КБ; логотипы 128×128). Список существующих файлов — `lib/images.ts`,
компоненты `GameLogo` / `ProviderLogo` / `BrandLogo` берут картинки оттуда.

Добавили новую игру/провайдера/казино в `lib/*.ts` — запустите из корня проекта (нужен Pillow):

```bash
python scripts/images/fetch_game_covers.py .
python scripts/images/fetch_brand_logos.py .
python scripts/images/build_manifest.py .
```

Скрипты пропускают уже скачанные файлы. Для игр без найденной обложки `build_manifest.py`
рисует аккуратную обложку с названием и провайдером. Плохую картинку можно просто удалить
и перезапустить скрипты.
