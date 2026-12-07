# Cartel Mon

<p align="center">
  <a href="https://github.com/SergioOficial/CartelMon/releases/latest/download/cartel-mon.apk">
    <img src="https://img.shields.io/badge/DESCARGAR-APK%20ANDROID-7C4DFF?style=for-the-badge&logo=android&logoColor=white" alt="Descargar Cartel Mon para Android">
  </a>
  <br>
  <a href="https://github.com/SergioOficial/CartelMon/releases/latest">Ver versión y cambios</a>
</p>

**Cartel Mon** es una aventura RPG para Android protagonizada por Tom y los Crats, criaturas llegadas a la Tierra dentro de un meteorito hace millones de años.

## Características
- Aventura individual en orientación horizontal.
- Primer mapa de aventura: Sendero del Primer Metal, adaptado a partir del mapa Route 29 de Project Palladium.
- Movimiento en cuatro direcciones con teclado o controles táctiles.
- Mapa de ruta clásica con NPC y diálogos originales de Cartel Mon, hierba alta, zonas de exploración y la prueba de la Guardiana Lía.
- Captura de Crats mediante Chips.
- Combates por turnos con efectos de sonido para ataques, capturas y recompensas.
- Equipo de hasta seis Crats.
- Cratopedia y ocho Metals.
- Guardado local con migración de datos entre versiones.
- Biblioteca local de spritesheets, animaciones, texturas de mundo, mapas TMX y efectos de sonido para el juego y las próximas regiones.
- Comprobación online opcional de nuevas versiones; el juego sigue funcionando sin conexión.

## Exploración
La nueva aventura comienza en casa de Tom. Sus padres le cuentan el origen de los Crats y le entregan tres Chips para que escoja a su primer compañero: Brasal, Burbu o Voltín. Después de la elección comienza la exploración del primer mapa, que utiliza el mapa gráfico Route 29, compartido por Project Palladium en Team Aqua's Asset Repo para uso gratuito con atribución. Los NPC y Tom usan sprites de personajes de Monstruos Guardianes; el protagonista tiene apariencias direccionales y el control táctil usa el D-pad gráfico de Guardianes. La Guardiana Lía protege la primera Metal y entrega la medalla cuando Tom supera su prueba. En ordenador se puede usar las flechas o WASD. Los encuentros aparecen al caminar por la hierba alta.

## Dirección artística
Cartel Mon utiliza una presentación RPG de **pixel art**, con ventanas de diálogo, marcos clásicos, fondos y spritesheets de Monstruos Guardianes. El emblema original de Guardianes aparece acompañado por el título CARTEL MON. Los Crats de la historia seguirán desarrollándose como criaturas propias.

## Créditos de recursos
Consulta [ASSETS_CREDITS.md](ASSETS_CREDITS.md) y `app/src/main/assets/MAP-CREDITS.md` para la atribución del mapa de Project Palladium y los demás recursos.

## Música
La banda sonora de Guardianes se integra como música de fondo y continúa durante la aventura. El reproductor comienza tras la primera interacción del jugador y dispone de un control visible para silenciar o activar la música. Se conserva la atribución: **Featuring Music by Matthew Pablo — http://www.matthewpablo.com**.

## Guardado y actualizaciones
- El identificador Android permanece como `com.sergio.cartelmon`.
- La partida se guarda localmente con la clave `cartelmon-save` y esquema versionado.
- Las futuras actualizaciones deben conservar el identificador y utilizar la misma firma de publicación.
- No desinstales la aplicación ni borres sus datos si quieres conservar la partida.
- El aviso de actualización consulta `cartelmon-version.json` en el repositorio Monstruos Guardianes.

## Progreso de la aventura
- **Mapa 1 — Pueblo Cometa y Ruta 29:** explora el Bosque Antiguo, habla con la doctora Naira, el explorador Yeyo y Darek. Encuentra a la Guardiana Lía y vence al **Vigía de Piedra** junto a tu Crat para conseguir la **Metal 1**.
- El plan de contenido tendrá **8 versiones grandes en total**, una por cada Metal. La versión 0.6.0 contiene la primera región y la Metal 1; quedan **7 versiones grandes** para completar la aventura. Cada una añadirá una región y una Metal, conservando las zonas y el progreso anteriores.
- Las compilaciones automáticas de prueba no cuentan como versiones oficiales. Solo se publicará una versión oficial cuando se cree una etiqueta `vX.Y.Z` (por ejemplo, `v0.7.0`); así no se llenará la sección Releases con cada cambio del código.

## Referencia de diseño y créditos
El mapa gráfico Route 29 procede de la colección de *Project Palladium* conservada en [Team Aqua's Asset Repo](https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo/tree/main/Maps/Project%20Palladium). El README de esa colección indica que el equipo liberó sus recursos para uso gratuito y solicita acreditar al equipo completo. Cartel Mon adapta el escenario con los NPC, diálogos, encuentros y progresión propios de su historia; no reutiliza personajes ni argumentos de Pokémon. Créditos al equipo completo de Project Palladium y a los mantenedores de Team Aqua's Asset Repo.

## Compilar
El workflow **Android APK** descarga los recursos, valida los archivos y compila `app:assembleDebug`. Cada cambio genera un artefacto de prueba en Actions; las publicaciones oficiales se crean únicamente al subir una etiqueta de versión `vX.Y.Z`. El botón del README apunta a la última versión oficial.

## Créditos y licencias
Los recursos reutilizados mantienen sus licencias y atribuciones originales. Las notas y archivos de licencia se incluyen dentro de `app/src/main/assets/guardian/`.
