| Función    | Librería                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------- |
| Generar QR | [angularx-qrcode GitHub](https://github.com/Cordobo/angularx-qrcode?utm_source=chatgpt.com) |
| Leer QR    | [ZXing Angular Scanner](https://github.com/zxing-js/ngx-scanner?utm_source=chatgpt.com)     |
| Compresión | [lz-string GitHub](https://github.com/pieroxy/lz-string?utm_source=chatgpt.com)             |



// TODO
!!!QR CODE TO SWAP PAGE

color venga de la data
se debe eliminar por id no por pos
boton de ir arriba
hover map info country
las que estan marcadas que brillen y tengas animacion las importantes
exportar/importar btn
- missing & repeated cromos pdf!!!
- missing & repeated cromos jpg!!!
elegir forma de slots
slot info popup
boton de compartir en whatsapp y en facebook
elegir idioma según ese idioma se muestren los países
**agregar/editar/eliminar un nuevo equipo/slot
**aplicar skeleton a slots
**agregar/editar/eliminar un nuevo grupo
**mover con las flechas


// Fix
cuando se mantiene presionado en movil se está restando cada 500ms si qty es < 2 si es mayot está mostrando el modal pero si se mantiene presionado se ejecuta 2 veces ya ques es sobre 500ms que se ejecuta
en need & duplicates todos los slots suenan igual
cuando se baja la fuente de monserrat a 100 300 400 o se sube 700 no cambia
dentro de la etiqueta summary no puede haber enlaces o botones y yo tengo el link al país ahí
escocia, curacao, inglaterra, cabo verde no funcionan en mapas


// ALO TODO
preloader
lock button


select en el contador para ver de a cuanto va sumando por defecto en 1
boton en el contador de vaciar
cuando no han habido cambios poner disabled el boton de counter modal
a la derecha mostrar el contador de los que se han agregado nuevos

boton marcar todos los slots del album con modal de confirmacion
boton desmarcar todo reset album con modal de confirmacion

toogle marcar/desmarcar todos los slots de un país con modal de confirmacion
toogle marcar/desmarcar todos los slots de un grupo con modal de confirmacion

toggle 3 ordenar A-Z
toggle 3 ordenar las que mas me faltan
aplicar webscrapping para info


// STATS PAGE
- percentage of album 🤩 
- progress album (total missing, total I have, total stickers percentage)
- progress duplicates (total missing, total I have, most repeated, total stickers percentage)  
- progress especiales (total missing, total I have, total stickers percentage)
- progress goalkeepers (total missing, total I have, total stickers percentage)
- progress defensers (total missing, total I have, total stickers percentage)
- progress midfielders (total missing, total I have, total stickers percentage)
- progress forwards (total missing, total I have, total stickers percentage)
- progress logo (total missing, total I have, total stickers percentage)
- progress teams (total missing, total I have, total stickers percentage)
- progress captains (total missing, total I have, total stickers percentage)
- progress legends (total missing, total I have, total stickers percentage)
- progress groups (total missing, total I have, total stickers percentage)
- progress country (total missing, total I have, total stickers percentage)
- pie chart or line chart stats about album progress


// FILTERS
- search by country code ('fra') es-eng('czech rep', 'rep checa')
- search by alt ('czechia', 'chequia') emoji('🇨🇿') group('A')
- search by continent ('europe', 'europa')
- in all filters remove special characters '- spaces' transform lowercase


// Logros (1%, 25%, 75%, all)
- 1 team
- 5 teams
- 10 teams
- 30 teams
- 40 teams
- all teams
  
- 1 group
- 3 groups
- 5 groups
- 10 groups
- all groups

- 3 captains
- 15 captains
- 35 captains
- all captains
  
- 3 team photo
- 15 team photo
- 35 team photo
- all team photo

- 3 logo shields
- 15 logo shields
- 35 logo shields
- all logo shields
  
- 3 goalkeepers
- 15 goalkeepers
- 35 goalkeepers
- all goalkeepers
  
- 3 delanteros
- 15 delanteros
- 35 delanteros
- all delanteros

- 3 mediocampistas
- 15 mediocampistas
- 35 mediocampistas
- all mediocampistas
  
- 3 defensores
- 15 defensores
- 35 defensores
- all defensores

- 1 fwc
  10 fwc
- 15 fwc
- all fwc

- 1 coca cola
- 5 coca cola
- 10 coca cola
- all coca cola

- 3 ex-world champion
- 15 ex-world champion
- 35 ex-world champion
- all ex-world champion

- 1 legend
- 3 legends
- 5 legends
- 10 legends
- all current legends

- 1 row or column
- 5 rows or columns
- 25 rows or columns
- 50 rows or columns
- 70 rows or columns
- all rows or columns

- 1 cromo
- 10 cromos
- 50 cromos
- 150 cromos
- 300 cromos
- 500 cromos
- 750 cromos
- all cromos

- 10% album
- 25% album
- 50% album
- 75% album
- 99% album
- 100% album

- 1 repeated
- 5 repeated
- 25 repeated
- 50 repeated
- 70 repeated
- 100 repeated



// PERFORMANCE
refactorizar onAddSticker, onRemoveSticker & openCounterModal se ejecuta en los componentes all, need, duplicates y es exactamente lo mismo pasarlo por un helper
refactorizar html
refactorizar funciones grandes
no debería copiar cuando no hay nada
cuando faltan todas dejar uno por defecto
lo mismo para repetidas y especiales memoization y si vuelven y le dan click al boton sin hacer ningun cambio que cargue lo mismo pero no que lo recalcule
