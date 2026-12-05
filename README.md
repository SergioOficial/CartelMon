<div align="center">

# 🐾 CARTELMON

### RPG de criaturas · Android

**Proyecto basado en GuardianMonsters, conservando su juego original.**

<img src="https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white" />
<img src="https://img.shields.io/badge/Engine-libGDX-blueviolet?style=for-the-badge" />
<img src="https://img.shields.io/badge/Estado-APK%20disponible-success?style=for-the-badge" />

[![Descargar APK](https://img.shields.io/badge/⬇️%20DESCARGAR-APK%20ANDROID-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/SergioOficial/CartelMon/main/downloads/CartelMon.apk)

</div>

---

## 🌿 Sobre el proyecto

CartelMon es el repositorio desde el que se prepara una compilación Android del RPG **GuardianMonsters**. Se conserva el proyecto original: su nombre dentro del juego, sus menús, sus mecánicas, sus recursos y su estructura. No se reemplaza el origen ni se presenta el trabajo original como creado desde cero.

## 🎮 Contenido del juego original

- Exploración de mapas y movimiento en cuatro direcciones.
- Captura y entrenamiento de criaturas.
- Combates por turnos con habilidades y elementos.
- Inventario, equipo y progresión.
- Efectos de clima y ciclos de día.

## 📱 Descargar para Android

<div align="center">

### [⬇️ DESCARGAR CARTELMON APK](https://raw.githubusercontent.com/SergioOficial/CartelMon/main/downloads/CartelMon.apk)

**Archivo:** `CartelMon.apk` · descarga directa desde GitHub Releases

</div>

Pulsa el botón y se descargará directamente `CartelMon.apk` desde la carpeta `downloads/` del propio repositorio. GitHub Actions compila el proyecto y guarda el APK generado dentro del código; no se usa Releases ni un ZIP.

> Esta es una compilación **debug** para pruebas, no una versión release firmada para Google Play. La aplicación conserva la identidad que trae GuardianMonsters. El APK es un archivo generado por el flujo de compilación y guardado en este repositorio.

## 🧩 Versiones originales

| Componente | Versión |
|---|---:|
| Gradle Wrapper | 7.1 |
| Android Gradle Plugin | 4.1.3 |
| Kotlin | 1.4.32 |
| libGDX | 1.10.0 |
| Android compile SDK | 30 |
| Android min SDK | 19 |
| Java para CI | 11 |

Se mantienen las versiones del proyecto de origen para evitar mezclar dependencias incompatibles.

## 🛠️ Obtener el código

Clona el repositorio incluyendo el submódulo:

```bash
git clone --recurse-submodules https://github.com/SergioOficial/CartelMon.git
cd CartelMon/GuardianMonsters/GuardianMonsters
./gradlew :android:assembleDebug
```

En Windows:

```bat
gradlew.bat :android:assembleDebug
```

## 📌 Estado

- [x] Repositorio CartelMon preparado.
- [x] Código original enlazado sin eliminar su procedencia.
- [x] README decorado y licencias/origen documentados.
- [x] Flujo de compilación Android configurado.
- [x] APK generado correctamente en GitHub Actions.
- [ ] Prueba de instalación en dispositivo Android.

---

<details>
<summary>📜 Origen, créditos y licencias</summary>

**Proyecto original:** [GuardianMonsters — repositorio de origen](https://github.com/lucidtanooki/guardian_monsters).

Se conserva el código original y sus avisos de copyright. Según la documentación del proyecto, el código de GuardianMonsters está bajo **Apache License 2.0**. Los recursos gráficos y componentes de terceros tienen licencias propias; el proyecto original identifica recursos CC-BY-3.0 y otras licencias.

Antes de redistribuir el APK o cualquier recurso, deben conservarse los avisos y atribuciones aplicables. Consulta los archivos de licencia y `GuardianMonsters/third-party-notes/` dentro del código original. Este README no sustituye ni elimina esos avisos.

</details>

<div align="center">

**CartelMon · Compilación comunitaria de GuardianMonsters**

</div>
