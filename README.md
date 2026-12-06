<div align="center">

# 🐾 MOUSTRO GUARDIAN

### RPG de aventura, exploración y captura de criaturas para Android

**Adaptación independiente mantenida por [@SergioOficial](https://github.com/SergioOficial).**

<img src="https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white" />
<img src="https://img.shields.io/badge/Engine-libGDX-blueviolet?style=for-the-badge" />
<img src="https://img.shields.io/badge/Idioma-Español-orange?style=for-the-badge" />

[![Descargar APK](https://img.shields.io/badge/⬇️%20DESCARGAR-APK%20ANDROID-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/SergioOficial/Moustro_Guardian/main/downloads/CartelMon.apk)

</div>

---

## 🌿 Sobre el juego

Moustro Guardian es una adaptación del proyecto original **Guardian Monsters**, un RPG de aventura en el que exploras el mundo, conoces criaturas guardianas y participas en combates por turnos.

- Explora diferentes mapas y zonas.
- Encuentra, captura y entrena criaturas.
- Combate por turnos usando habilidades y elementos.
- Administra tu equipo, inventario y progreso.
- Descubre personajes, conversaciones y secretos del mundo.

## 📱 Descargar para Android

<div align="center">

### [⬇️ DESCARGAR MOUSTRO GUARDIAN (APK)](https://raw.githubusercontent.com/SergioOficial/Moustro_Guardian/main/downloads/CartelMon.apk)

**Descarga directa:** `downloads/CartelMon.apk` · archivo APK.

</div>

El proyecto incluye un flujo de GitHub Actions para compilar la aplicación Android. La existencia del archivo APK no significa que todas las funciones hayan sido probadas en un dispositivo; los errores de conversaciones con NPC y del tutorial siguen pendientes de validación.

## 🌎 Traducción al español

La localización al español está en progreso. Ya existen traducciones para la interfaz general, varios textos de mapas, combates, ataques, elementos e inventario.

**Todavía no es una traducción completa:** el archivo de nombres y descripciones de criaturas (`monsters.properties`) no tiene su correspondiente `monsters_es.properties`, y hay textos de mapas que deben revisarse y completar. No se presenta el juego como totalmente traducido hasta terminar esa revisión.

Los archivos de idioma están en `android/assets/l18n/`.

## 🧰 Compilar desde el código fuente

Requisitos: JDK 11 y Android SDK.

**Linux / macOS**
```bash
git clone https://github.com/SergioOficial/Moustro_Guardian.git
cd Moustro_Guardian
chmod +x gradlew
./gradlew clean :android:assembleDebug
```

**Windows**
```bat
git clone https://github.com/SergioOficial/Moustro_Guardian.git
cd Moustro_Guardian
gradlew.bat clean :android:assembleDebug
```

El APK de depuración se genera en:

`android/build/outputs/apk/debug/android-debug.apk`

## 🧩 Tecnología

- Kotlin y Java
- libGDX
- Gradle
- Android

## 👥 Créditos y atribuciones

**Adaptación de esta edición**
- **SERGIO DEV** — mantenimiento del repositorio, adaptación y traducción al español en progreso, y aportes a esta edición.

**Proyecto original**
- [Guardian Monsters — proyecto original](https://github.com/lucidtanooki/guardian_monsters).

Se mantienen los créditos, avisos de autoría y licencias originales. Esta adaptación no es una publicación oficial ni está afiliada a los autores originales. Consulta [LICENSE.txt](LICENSE.txt) y [third-party-notes/](third-party-notes/).

---

<div align="center">

**MOUSTRO GUARDIAN · SERGIO DEV**

</div>
