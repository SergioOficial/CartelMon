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
- Exploración libre de la Pradera del Meteorito con cámara que sigue a Tom.
- Movimiento en cuatro direcciones con teclado o controles táctiles.
- Caminos, agua, árboles, casas, NPC y encuentros salvajes en la hierba.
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

## Plan de ocho actualizaciones
La primera zona explorable es la Pradera del Meteorito. El contenido se ampliará con nuevas regiones, Crats, personajes, historia, desafíos y Metals.

## Compilar
El workflow **Android APK** descarga los recursos, valida los archivos y compila `app:assembleDebug`. El APK se publica como artefacto de Actions y en un lanzamiento nuevo e inmutable por cada compilación; el botón del README siempre apunta al lanzamiento más reciente..

## Créditos y licencias
Los recursos reutilizados mantienen sus licencias y atribuciones originales. Las notas y archivos de licencia se incluyen dentro de `app/src/main/assets/guardian/`.
