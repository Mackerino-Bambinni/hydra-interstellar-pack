Кастомные прицелы Cannon Range HUD 0.1.41

Папка экземпляра Minecraft: config/cannonrangehud/sights
Добавь PNG с прозрачным фоном. Центр картинки совпадает с центром прицела.
F8 → Кастомные прицелы → Перезагрузить → выбери название.
Перезапуск Minecraft не требуется. Кнопка «Открыть папку» открывает эту папку.
Выбор сохраняется в cannonrangehud-client.toml, sights.customSight.
Кнопка «Стандартный» возвращает исходный прицел.
PNG работает самостоятельно; дополнительный JSON имеет то же имя:

my_sight.png
my_sight.json:
{
  "name": "Мой прицел",
  "heightFraction": 0.5
}

heightFraction — высота картинки относительно высоты экрана, от 0.05 до 1.5.
Пропорции PNG сохраняются, по умолчанию высота равна половине экрана.
PNG: до 4096×4096 и 8 МиБ. JSON: до 64 КиБ.
Повреждённые файлы пропускаются; детали ошибки находятся в logs/latest.log.
Удалённый или повреждённый выбранный прицел заменяется стандартным.
Картинка используется в третьем лице и панорамной оптике наводчика/командира.
Маркер фактического направления пушки и данные дальномера остаются отдельными.
Переключатель «Прицел» в F8 скрывает также кастомную картинку.

Это формат PNG/JSON этого мода. Файлы прицелов War Thunder .blk напрямую
не читаются. Деления картинки не калибруются автоматически под боеприпас
или увеличение оптики. Для точных делений нарисуй/настрой их отдельно.

Custom sights: transparent PNG plus optional same-name JSON with name and
heightFraction (0.05..1.5). Open F8 → Custom sights → Reload and select.
The center of the image is the aiming center. Aspect ratio is preserved.
War Thunder .blk files are not imported. Image markings are not automatically
calibrated for ammunition, range or zoom. See example.png / example.json.
