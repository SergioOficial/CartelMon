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
- Combates por turnos.
- Equipo de hasta seis Crats.
- Cratopedia y ocho Metals.
- Guardado local con migración de datos entre versiones.
- Comprobación online opcional de nuevas versiones; el juego sigue funcionando sin conexión.

## Exploración
La aventura comienza en el Sendero del Primer Metal. El mapa base procede de Route 29, un recurso de Project Palladium publicado en Team Aqua's Asset Repo para uso y edición gratuitos. Se adaptaron los nombres, personajes, diálogos y acontecimientos a la historia de Tom, los Crats, los Chips y la Orden del Eclipse. La Guardiana Lía protege la primera Metal y entrega la medalla cuando Tom supera su prueba. Tom puede caminar en cuatro direcciones y la cámara acompaña su movimiento. En Android se incluye un pad táctil y en ordenador se puede usar las flechas o WASD. Los encuentros aparecen al caminar por la hierba alta.

## Dirección artística
Cartel Mon utiliza una presentación RPG de **pixel art**, con ventanas de diálogo, marcos clásicos, fondos y spritesheets de Monstruos Guardianes. El emblema original de Guardianes aparece acompañado por el título CARTEL MON. Los Crats de la historia seguirán desarrollándose como criaturas propias.

## Créditos de recursos
Consulta [ASSETS_CREDITS.md](ASSETS_CREDITS.md) para la atribución del mapa base de Project Palladium y el repositorio de Team Aqua's Asset Repo.

## Música
La banda sonora de Guardianes se integra como música de fondo y continúa durante la aventura. El reproductor comienza tras la primera interacción del jugador y dispone de un control visible para silenciar o activar la música. Se conserva la atribución: **Featuring Music by Matthew Pablo — http://www.matthewpablo.com**.

## Guardado y actualizaciones
- El identificador Android permanece como `com.sergio.cartelmon`.
- La partida se guarda localmente con la clave `cartelmon-save` y esquema versionado.
- Las futuras actualizaciones deben conservar el identificador y utilizar la misma firma de publicación.
- No desinstales la aplicación ni borres sus datos si quieres conservar la partida.
- El aviso de actualización consulta `cartelmon-version.json` en el repositorio Monstruos Guardianes.

## Progreso de la aventura
- **Mapa 1 — Pueblo Cometa y Ruta del Bosque Antiguo:** explora la laguna, cruza el puente, conoce a Naira, Nilo y Darek, y llega al Santuario de la Piedra. Habla con Lía y vence al Vigía de la Piedra junto a tu Crat para conseguir la **Metal 1**.
- Las siguientes actualizaciones añadirán una región nueva y una Metal nueva cada vez, conservando las zonas y el progreso anteriores.

## Referencia de diseño y créditos
La composición de la primera ruta toma como referencia visual **Route 29**, del paquete de mapas de *Project Palladium* conservado en [Team Aqua's Asset Repo](https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo/tree/main/Maps/Project%20Palladium). El README de ese paquete indica que el equipo liberó sus recursos para uso público y solicita acreditar al equipo completo. Para mantener la identidad de Cartel Mon, el escenario jugable se ha redibujado con código y elementos propios: no se ha copiado la imagen del mapa ni se han reutilizado personajes, nombres o historia de Pokémon. Créditos al equipo completo de Project Palladium y a los mantenedores de Team Aqua's Asset Repo.

## Compilar
El workflow **Android APK** descarga los recursos, valida los archivos y compila `app:assembleDebug`. El APK se publica como artefacto de Actions y en un lanzamiento nuevo e inmutable por cada compilación; el botón del README siempre apunta al lanzamiento más reciente..

## Créditos y licencias
Los recursos reutilizados mantienen sus licencias y atribuciones originales. Las notas y archivos de licencia se incluyen dentro de `app/src/main/assets/guardian/`.
