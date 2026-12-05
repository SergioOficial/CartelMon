<div align="center">

# 🐾 CARTELMON

### Captura · Entrena · Combate

**Un RPG de criaturas para Android, con identidad propia.**

<img src="https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white" />
<img src="https://img.shields.io/badge/Engine-libGDX-blueviolet?style=for-the-badge" />
<img src="https://img.shields.io/badge/Status-en%20desarrollo-orange?style=for-the-badge" />

</div>

---

## 🌿 Sobre el juego

CartelMon es un RPG de exploración, captura, entrenamiento y combate de criaturas. La primera versión Android parte de una base 2D ya existente y se está adaptando progresivamente con nombre, paquete y presentación propios.

## 🎮 Características de la base jugable

- Exploración de mapas y movimiento en cuatro direcciones.
- Captura y entrenamiento de criaturas.
- Combates por turnos con habilidades y elementos.
- Inventario, equipo y progresión.
- Efectos de clima y ciclos de día.

> CartelMon no es todavía un juego 3D tipo Pixelmon. La base actual es un RPG 2D; las funciones nuevas se incorporarán y probarán por etapas.

## 📱 Descargar y compilar

Los APK se generan mediante GitHub Actions cuando se actualiza el proyecto o se ejecuta manualmente el flujo **Android APK**. El primer trabajo automático se iniciará con el siguiente cambio en la rama `main`.

1. Abre la pestaña **Actions**.
2. Selecciona **Android APK**.
3. Entra en la ejecución más reciente que haya terminado correctamente.
4. Descarga el artefacto **CartelMon-debug-apk**.

El APK debug queda firmado para instalación de prueba. Todavía no hay una versión de lanzamiento firmada para publicar en tiendas.

## 🧩 Tecnología y compatibilidad

| Componente | Versión base |
|---|---:|
| Gradle Wrapper | 7.1 |
| Android Gradle Plugin | 4.1.3 |
| Kotlin | 1.4.32 |
| libGDX | 1.10.0 |
| Compile SDK | 30 |
| Min SDK | 19 |
| Java | 11 en CI |

Se conserva el conjunto de versiones de la base original para evitar incompatibilidades por actualizaciones aisladas. La compilación de CI sirve para detectar fallos; la compatibilidad final debe comprobarse en dispositivos reales.

## 🛠️ Desarrollo

El código base se incorpora como submódulo en `GuardianMonsters/`. El script `scripts/brand_android.py` aplica la identidad Android de CartelMon durante la compilación sin alterar el historial del proyecto upstream.

Para compilar localmente:

```bash
git clone --recurse-submodules https://github.com/SergioOficial/CartelMon.git
cd CartelMon/GuardianMonsters/GuardianMonsters
./gradlew :android:assembleDebug
```

En Windows usa `gradlew.bat :android:assembleDebug`.

## 📌 Estado del proyecto

- [x] Repositorio propio y nombre CartelMon.
- [x] Identidad Android propia aplicada durante CI.
- [x] Flujo automático para generar APK de prueba.
- [ ] Adaptación de menús, interfaz y controles táctiles.
- [ ] Sustituir progresivamente criaturas, mapas y recursos por contenido original.
- [ ] Pruebas de rendimiento y compatibilidad en Android.
- [ ] Firma de una versión release para distribución.

---

<details>
<summary>📜 Créditos y licencias</summary>

CartelMon utiliza como punto de partida el proyecto [GuardianMonsters](https://github.com/lucidtanooki/guardian_monsters). Su código se distribuye bajo Apache-2.0 y sus recursos gráficos indican CC-BY-3.0 y licencias de terceros. Se mantienen las atribuciones y avisos exigidos por cada licencia; consulta `GuardianMonsters/third-party-notes/` antes de redistribuir.

</details>

<div align="center">

**CartelMon · Proyecto de SergioOficial**

</div>
