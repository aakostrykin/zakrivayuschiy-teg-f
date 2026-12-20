# SVG

SVG-иконки проекта:

- дискета (`floppy-disk`) — отдельный файл `floppy-disk.svg`, подключается через `<img class="icon">` в кнопке «Сохранить на память» и `<img class="modal__icon">` в модальном окне. В файле заливка задана жёстко (`fill="#000"`), цвет в кнопке меняется через `filter: invert(1)` и `mix-blend-mode: difference`;
- сердце (`like-icon`) — по-прежнему инлайновый SVG в `index.html`: нужен доступ к группам `.heart`, `.core`, `.main-body`, `.sparks`, чтобы анимировать их через CSS и переключать класс `is-liked` из скрипта.
