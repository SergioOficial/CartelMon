<div align="center">

# 🐾 CARTELMON

### CARTELS · RPG de criaturas para Android

**Proyecto independiente mantenido por [@SergioOficial](https://github.com/SergioOficial).**

<img src="https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white" />
<img src="https://img.shields.io/badge/Engine-libGDX-blueviolet?style=for-the-badge" />
<img src="https://img.shields.io/badge/Criaturas-Cartels-7c3aed?style=for-the-badge" />

[![Descargar APK](https://img.shields.io/badge/⬇️%20DESCARGAR-APK%20ANDROID-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/SergioOficial/CartelMon/main/downloads/CartelMon.apk)

</div>

---

## 🌿 El juego

CartelMon es un RPG de aventura y captura de criaturas inspirado en los RPG clásicos. Las criaturas del juego reciben el nombre de **Cartels**.

- Explora mapas y zonas del mundo.
- Muévete en cuatro direcciones.
- Encuentra, captura y entrena Cartels.
- Combate por turnos con habilidades y elementos.
- Gestiona el inventario, el equipo y la progresión.
- Disfruta de efectos de clima y ciclos de día.

## 📱 Descargar para Android

<div align="center">

### [⬇️ DESCARGAR CARTELMON APK](https://raw.githubusercontent.com/SergioOficial/CartelMon/main/downloads/CartelMon.apk)

**Descarga directa:** `downloads/CartelMon.apk` · no es un ZIP.

</div>

El APK se genera automáticamente con GitHub Actions. Antes de publicarlo, el flujo comprueba que el archivo sea válido, que esté firmado, que incluya las bibliotecas nativas ARM64 y que conserve el paquete, la actividad de inicio y la orientación horizontal. Esta validación de compilación no sustituye una prueba de ejecución en un dispositivo Android.

> La primera instalación puede mostrar el aviso habitual de Android para aplicaciones instaladas fuera de Google Play. Instala únicamente el APK publicado en este repositorio.

## 🧰 Compilar desde el código fuente

Requisitos: JDK 11 y Android SDK.

**Linux / macOS**
```bash
git clone https://github.com/SergioOficial/CartelMon.git
cd CartelMon
chmod +x gradlew
./gradlew clean :android:assembleDebug
```

**Windows**
```bat
git clone https://github.com/SergioOficial/CartelMon.git
cd CartelMon
gradlew.bat clean :android:assembleDebug
```

El APK de depuración se genera en:

`android/build/outputs/apk/debug/android-debug.apk`

## 🧩 Tecnología

- Kotlin
- libGDX
- Gradle
- Android

El código y los módulos del juego están integrados directamente en este repositorio. No se utiliza ningún submódulo ni se requiere clonar otro repositorio para compilarlo.

## 👤 Mantenimiento y créditos

- **Adaptación y mantenimiento:** [@SergioOficial](https://github.com/SergioOficial).
- **Proyecto base:** [lucidtanooki/guardian_monsters](https://github.com/lucidtanooki/guardian_monsters).

CartelMon es una adaptación independiente y no es una publicación oficial ni está afiliada a los autores originales. Se conservan los avisos de autoría, las licencias y las atribuciones de los recursos originales y de terceros. Consulta [LICENSE.txt](LICENSE.txt) y [third-party-notes](third-party-notes/).

---

<div align="center">

**CARTELMON · CARTELS · @SergioOficial**

</div>
