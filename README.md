# CartelMon

RPG de captura, entrenamiento y combate de criaturas para Android.

## Base de desarrollo

Este proyecto toma como referencia técnica **GuardianMonsters**, un RPG open source construido con libGDX:
- Fuente upstream: https://github.com/lucidtanooki/guardian_monsters
- Código upstream: Apache-2.0.
- Recursos gráficos upstream: CC-BY-3.0 y licencias individuales; revisar atribuciones antes de redistribuir.

La referencia original usa una arquitectura multi-módulo Kotlin/Java y LibGDX. No se mezclan sus dependencias con las de SlugTerra3D: CartelMon se mantiene como proyecto independiente.

## Compatibilidad inicial detectada en upstream

| Componente | Versión de referencia |
|---|---:|
| Gradle Wrapper | 7.1 |
| Android Gradle Plugin | 4.1.3 |
| Kotlin | 1.4.32 |
| LibGDX | 1.10.0 |
| Android compile SDK | 30 |
| Android min SDK | 19 |
| Java | 8 |

Estas son las versiones originales verificadas, no una promesa de compatibilidad con SDK actuales. Antes de actualizar una dependencia se debe compilar y probar el APK; las actualizaciones se harán en conjunto y no mezclando versiones al azar.

## Estado

- [x] Repositorio CartelMon creado.
- [x] Proyecto base y licencias documentados.
- [ ] Incorporar el código completo upstream y sus recursos respetando atribuciones.
- [ ] Adaptar identidad, controles táctiles y pantallas a CartelMon.
- [ ] Compilar APK Android y validar en dispositivo.

## Créditos

GuardianMonsters — Georg Eckert: https://github.com/lucidtanooki/guardian_monsters
