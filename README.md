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
- Primer mapa de aventura: Villa Meteoro, Laguna Esmeralda, senderos boscosos y claro de desafío.
- Movimiento en cuatro direcciones con teclado o controles táctiles.
- Mapa inspirado en la estructura de rutas clásicas de RPG, con NPC interactivos, diálogos, hierba alta, laguna, casas y una arena de desafío.
- Captura de Crats mediante Chips.
- Combates por turnos.
- Equipo de hasta seis Crats.
- Cratopedia y ocho Metals.
- Guardado local con migración de datos entre versiones.
- Comprobación online opcional de nuevas versiones; el juego sigue funcionando sin conexión.

## Exploración
La aventura comienza en un mapa pixel art explorable. Tom puede caminar en cuatro direcciones, recorrer senderos y acercarse a diferentes zonas; el escenario se desplaza con la cámara. En Android se incluye un pad táctil y en ordenador se puede usar las flechas o WASD. Los encuentros aparecen al caminar por la hierba alta.

## Dirección artística
Cartel Mon utiliza una presentación RPG de **pixel art**, con ventanas de diálogo, marcos clásicos, fondos y spritesheets de Monstruos Guardianes. El emblema original de Guardianes aparece acompañado por el título CARTEL MON. Los Crats de la historia seguirán desarrollándose como criaturas propias.

## Música
La banda sonora de Guardianes se integra como música de fondo y continúa durante la aventura. El reproductor comienza tras la primera interacción del jugador y dispone de un control visible para silenciar o activar la música. Se conserva la atribución: **Featuring Music by Matthew Pablo — http://www.matthewpablo.com**.

## Guardado y actualizaciones
- El identificador Android permanece como `com.sergio.cartelmon`.
- La partida se guarda localmente con la clave `cartelmon-save` y esquema versionado.
- Las futuras actualizaciones deben conservar el identificador y utilizar la misma firma de publicación.
- No desinstales la aplicación ni borres sus datos si quieres conservar la partida.
- El aviso de actualización consulta `cartelmon-version.json` en el repositorio Monstruos Guardianes.

## Progreso de la aventura
- **Mapa 1 — Villa Meteoro y Laguna Esmeralda:** exploración, historia inicial de los Crats, personajes Naira, Nilo, Darek y Guardiana Lía. Habla con Lía en el claro del este y vence su prueba para conseguir la **Metal 1**.
- Las siguientes actualizaciones añadirán una región nueva y una Metal nueva cada vez, conservando las zonas y el progreso anteriores.

## Referencia de diseño y créditos
La estructura de rutas y la presentación clásica toman como referencia los mapas comunitarios de *Project Palladium* publicados en [Team Aqua's Asset Repo](https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo/tree/main/Maps/Project%20Palladium). Su README indica que el equipo de Project Palladium liberó sus recursos para uso público. Cartel Mon utiliza un diseño de mapa propio inspirado en ese lenguaje de rutas; no incorpora los mapas gráficos originales ni personajes, nombres o historia de Pokémon. Créditos al equipo completo de Project Palladium y a los mantenedores de Team Aqua's Asset Repo.

## Compilar
El workflow **Android APK** descarga los recursos, valida los archivos y compila `app:assembleDebug`. El APK se publica como artefacto de Actions y en un lanzamiento nuevo e inmutable por cada compilación; el botón del README siempre apunta al lanzamiento más reciente..

## Créditos y licencias
Los recursos reutilizados mantienen sus licencias y atribuciones originales. Las notas y archivos de licencia se incluyen dentro de `app/src/main/assets/guardian/`.
