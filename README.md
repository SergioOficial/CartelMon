<div align="center">

# 🐾 CARTELMON

### RPG de criaturas · Android

**RPG de criaturas con el código y los recursos integrados directamente en este repositorio.**

<img src="https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white" />
<img src="https://img.shields.io/badge/Engine-libGDX-blueviolet?style=for-the-badge" />
<img src="https://img.shields.io/badge/Estado-APK%20disponible-success?style=for-the-badge" />

[![Descargar APK](https://img.shields.io/badge/⬇️%20DESCARGAR-APK%20ANDROID-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/SergioOficial/CartelMon/main/downloads/CartelMon.apk)

</div>

---

## 🌿 Sobre el proyecto

CartelMon contiene una copia local e integrada del código fuente y los recursos del RPG original. Los archivos del juego están dentro de este repositorio como archivos normales: no se usa un submódulo, no se descarga el código desde otro repositorio durante la compilación y el proyecto puede clonarse sin dependencias Git externas. Se conservan los menús, mecánicas, recursos y avisos de licencia del proyecto original.

## 🎮 Contenido del juego original

- Exploración de mapas y movimiento en cuatro direcciones.
- Captura y entrenamiento de criaturas.
- Combates por turnos con habilidades y elementos.
- Inventario, equipo y progresión.
- Efectos de clima y ciclos de día.

## 📱 Descargar para Android

<div align="center">

### [⬇️ DESCARGAR CARTELMON APK](https://raw.githubusercontent.com/SergioOficial/CartelMon/main/downloads/CartelMon.apk)

**Archivo:** `CartelMon.apk` · descarga directa desde la carpeta `downloads/` del repositorio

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

Clona el repositorio normalmente; todo el código necesario está incluido:

```bash
git clone https://github.com/SergioOficial/CartelMon.git
cd CartelMon/GuardianMonsters/GuardianMonsters
./gradlew :android:assembleDebug
```

En Windows:

```bat
gradlew.bat :android:assembleDebug
```

## 📌 Estado

- [x] Repositorio CartelMon preparado.
- [x] Código y recursos integrados como archivos propios del repositorio (sin submódulos).
- [x] README decorado y licencias/origen documentados.
- [x] Flujo de compilación Android configurado.
- [x] APK generado correctamente en GitHub Actions.
- [ ] Prueba de instalación en dispositivo Android.

---

<details>
<summary>📜 Origen, créditos y licencias</summary>

**Crédito del proyecto original:** GuardianMonsters, desarrollado originalmente por sus autores en [lucidtanooki/guardian_monsters](https://github.com/lucidtanooki/guardian_monsters). El código se incorpora aquí localmente; este repositorio no es un fork ni depende del repositorio externo para compilar.

Se conserva el código original y sus avisos de copyright. Según la documentación del proyecto, el código de GuardianMonsters está bajo **Apache License 2.0**. Los recursos gráficos y componentes de terceros tienen licencias propias; el proyecto original identifica recursos CC-BY-3.0 y otras licencias.

Antes de redistribuir el APK o cualquier recurso, deben conservarse los avisos y atribuciones aplicables. Consulta los archivos de licencia y `GuardianMonsters/third-party-notes/` dentro del código original. Este README no sustituye ni elimina esos avisos.

</details>

<div align="center">

**CartelMon · Compilación comunitaria de GuardianMonsters**

</div>
