# Créditos de recursos — Cartel Mon

## Mapa de la primera zona
El archivo `app/src/main/assets/maps/route-29.png` utiliza el mapa **Route 29** de la colección **Project Palladium**, conservada en [Team Aqua's Asset Repo](https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo/tree/main/Maps/Project%20Palladium).

El README de la colección declara que el equipo de Project Palladium liberó sus recursos para uso público y pide acreditar al equipo completo. Se mantiene esa atribución. Cartel Mon adapta el escenario con sus propios NPC, diálogos, Crats, Chips, historia y desafío de la Metal 1.

Consulta también `app/src/main/assets/MAP-CREDITS.md` para los detalles de la adaptación.

## Recursos visuales y controles de Monstruos Guardianes
Se incorporaron sprites de personaje y NPC, controles direccionales, emblema, fondos de batalla, texturas de escenario y la fuente Pixel Operator desde el repositorio [SergioOficial/Monstruos_Guardianes](https://github.com/SergioOficial/Monstruos_Guardianes).

- Sprites de Tom y personajes: `Assets/Images/Sprites/hero`, `person1m` y `person1f`.
- D-pad y estados de dirección: `Assets/Images/UI/General/dpad_*.png`.
- Emblema, fondos y textura de mundo: `Assets/Images/Logos`, `Assets/Images/Backgrounds/Battle` y `Assets/Images/Tilesets`.
- Fuente Pixel Operator: `Assets/Fonts/pixel_operator`.

Se conservan los avisos de licencia de imágenes en `app/src/main/assets/guardian/ASSET-LICENSE.txt` y de la fuente en `app/src/main/assets/guardian/PIXEL-FONT-LICENSE.txt`. Los recursos se usan como elementos visuales de Cartel Mon; la historia, los Crats y el código del juego son propios.

## Biblioteca de sonido y recursos de juego
El workflow incorpora el paquete **RPG Sound Pack** de OpenGameArt, marcado como **Public Domain** en `Assets/SFX/rpg_sound_pack/LICENSE.txt` del repositorio de Guardianes. Se usan efectos para ataques, capturas y recompensas, y se conserva el resto de la biblioteca local para futuros eventos de juego.

También se empaquetan spritesheets, mapas TMX, animaciones y texturas PNG de Guardianes para el desarrollo de nuevas zonas y efectos. No se usan como sustituto de los diseños propios de los Crats.
