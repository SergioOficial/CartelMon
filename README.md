# Cartel Mon

<p align="center">
  <a href="https://github.com/SergioOficial/CartelMon/releases/download/android-latest/cartel-mon.apk">
    <img src="https://img.shields.io/badge/⬇%20DESCARGAR-APK%20ANDROID-7C4DFF?style=for-the-badge&logo=android&logoColor=white" alt="Descargar Cartel Mon para Android">
  </a>
  <br>
  <a href="https://github.com/SergioOficial/CartelMon/releases/tag/android-latest">Ver versión y cambios</a>
</p>

**Cartel Mon** es una aventura RPG instalable para Android sobre Tom y los Crats: criaturas llegadas a la Tierra dentro de un meteorito hace millones de años.

## Características en desarrollo
- Aventura individual protagonizada por Tom.
- Captura de Crats mediante Chips.
- Combates por turnos y entrenamiento.
- Colección / Cratopedia y guardado local.
- Progreso mediante ocho Metals.
- Estructura preparada para incorporar Crats legendarios en futuras actualizaciones.
- APK Android independiente; el juego se ejecuta sin conexión después de instalarse.

## Plan de ocho actualizaciones
El desarrollo se organizará en **ocho actualizaciones de contenido**. Cada versión ampliará el mundo, la historia, los Crats, las regiones y los desafíos hasta completar la aventura.

### Guardado compatible entre versiones
- La partida se guarda localmente en el almacenamiento de la aplicación.
- Las actualizaciones conservan el mismo identificador Android (com.sergio.cartelmon) para que Android mantenga los datos al instalar una versión nueva sobre la anterior.
- El guardado utiliza un número de esquema y una rutina de migración. Al añadir campos en futuras versiones, se migrarán los datos existentes en lugar de comenzar una partida nueva.
- No desinstales la aplicación ni borres sus datos si quieres conservar tu partida. Como precaución, conserva una copia de seguridad cuando se habilite la exportación de partidas.

## Aviso de nuevas versiones
Al iniciar, la aplicación consulta el archivo público cartelmon-version.json del repositorio Monstruos_Guardianes. Si encuentra un versionCode superior al de la aplicación instalada, muestra un aviso con el botón para abrir la descarga oficial. Si no hay internet o falla la consulta, el juego continúa funcionando sin conexión.

Para publicar una actualización:
1. Aumentar versionCode y versionName en app/build.gradle.kts.
2. Actualizar versionCode, versionName y el mensaje en cartelmon-version.json del repositorio público Monstruos_Guardianes.
3. Compilar y publicar el APK en la release android-latest.
4. Mantener el mismo applicationId y la misma firma de publicación para permitir la actualización conservando los datos.

## Construcción Android
El workflow **Android APK** compila el proyecto y publica el APK como artefacto de GitHub Actions y en la release android-latest.

## Universo
Los Crats son criaturas originales de Cartel Mon. Los Crats legendarios se incorporarán como contenido especial futuro; el sistema de datos reserva rarezas y categorías para ellos.

## Créditos
Cartel Mon reutilizará recursos compatibles de Monstruos Guardianes, respetando las licencias y créditos originales. Los recursos originales de Crats, personajes y mundo se irán incorporando al proyecto.

## Dirección visual pixel art\nLa interfaz usa ventanas de diálogo y marcos de estilo RPG clásico, tipografía Pixel Operator, spritesheets de personajes y criaturas, y texturas de Guardianes. El emblema se presenta junto al nombre CARTEL MON y no aislado. La banda sonora tiene control visible para activar o silenciar y continúa en el juego después de iniciar la aventura. Se reutilizan el sprite del héroe y sprites de monstruos como recursos visuales de referencia; los Crats propios seguirán teniendo diseños originales.\n\n## Recursos visuales y música
La pantalla principal incorpora una ilustración del menú y el emblema de **Monstruos Guardianes**, además de música local incluida en el APK. Se conservan los avisos y atribuciones del proyecto de origen en app/src/main/assets/guardian/. La ilustración se distribuye bajo CC-BY-3.0; la música de Matthew Pablo requiere atribución y se conserva su información de licencia. Créditos musicales visibles en el menú: **Featuring Music by Matthew Pablo — http://www.matthewpablo.com**.
