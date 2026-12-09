# 🇨🇺 CubaLife — Simulador de Vida

<p align="center"><b>Tu vida. Tus decisiones. Tu historia.</b></p>
<p align="center"><img src="https://img.shields.io/badge/Android-APK-3b8054?style=for-the-badge&logo=android" alt="Android APK"></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/SergioOficial/CubaLife-Simulator/main/1796649252363.jpg" width="112" height="112" alt="Foto de perfil de SergioOficial" style="border-radius:50%; object-fit:cover">
  <br><b>Creado por SergioOficial</b>
</p>

CubaLife es un simulador de vida para Android. Comienzas desde el nacimiento y construyes tu propia historia tomando decisiones a lo largo de los años.

## Características
- Interfaz vertical diseñada para teléfonos, con navegación inferior: Historia, Vidas, crear vida (+) y Ajustes.
- Varias vidas guardadas por separado y selección de la historia que quieres continuar.
- Creación de personaje con nombre, sexo, ciudad de nacimiento y dificultad.
- Catálogo de más de 1.000 trabajos y especialidades, mostrado por páginas.
- Centro de parches dentro del juego: busca y descarga automáticamente paquetes de contenido, y los aplica sin reinstalar la APK.
- Actualización de la aplicación separada para cambios que requieren una nueva APK.
- Pantalla de presentación «SERGIO DEV» en SVG con efecto neón.

## Características de simulación
- Simulación de vida por edades y etapas.
- Acontecimientos y preguntas con registro persistente para evitar repetir situaciones ya vistas.
- 60 logros exigentes con metas por etapas: años vividos, estudios, ahorros, amistades, relaciones y trayectoria.
- Delitos, investigaciones, juicios, testimonios, abogados y condenas de hasta 20 años.
- Vida en prisión con actividades y posibilidad de fuga del 24 %.
- Esperanza de vida variable, accidentes por decisiones peligrosas y continuación del legado con un hijo.
- Estadísticas de salud, felicidad, inteligencia, apariencia y energía.
- Escuela, trabajo, dinero en CUP, amistades con nombres variados y relaciones que evolucionan con el tiempo.
- Acontecimientos espontáneos durante la partida, sin depender únicamente del botón de pasar año.
- Música ambiental original de jazz caribeño suave, generada dentro del juego y sin conexión.
- Registro cronológico de acontecimientos.
- Guardado automático doble: almacenamiento Android permanente y copia local del navegador.
- Personajes pixel art en pantallas y acontecimientos.
- Interfaz en español con identidad cubana.

## Descargar

<badge color="success">Versión 2.6.0 · nueva actualización</badge>


<p align="center">
  <a href="https://github.com/SergioOficial/CubaLife-Simulator/releases/latest/download/cubalife.apk">
    <img src="https://img.shields.io/badge/⬇%20DESCARGAR%20CUBALIFE-APK%20v2.6.0-238636?style=for-the-badge&logo=android&logoColor=white" alt="Descargar CubaLife APK v2.4.0">
  </a>
</p>

<p align="center">Descarga directa del APK oficial para Android. También puedes consultar <a href="https://github.com/SergioOficial/CubaLife-Simulator/releases">todas las versiones</a>.</p>

## Próximas expansiones
Familia, estudios más completos, profesiones, economía, relaciones, propiedades, actividades y acontecimientos inspirados en la vida cotidiana cubana.

## Firma permanente de Android (requisito de compilación)

Las APK oficiales se firman con una clave de publicación permanente. Para activar la compilación firmada, configura estos cuatro secretos en **Settings → Secrets and variables → Actions**:

- `CUBALIFE_KEYSTORE_BASE64`: contenido completo del archivo Base64 del keystore privado.
- `CUBALIFE_KEYSTORE_PASSWORD`: contraseña del almacén.
- `CUBALIFE_KEY_ALIAS`: alias de la clave.
- `CUBALIFE_KEY_PASSWORD`: contraseña de la clave.

No subas el keystore ni sus contraseñas al repositorio. Conserva varias copias seguras: perder esta clave impedirá publicar actualizaciones compatibles. La nueva firma se utilizará desde CubaLife 1.2.3; no coincide con la firma temporal de las APK de depuración anteriores, por lo que la primera instalación de esta versión puede requerir exportar/resguardar las partidas y reinstalar.

## Compilar
El workflow Android APK compila la variante release con la clave permanente configurada en GitHub Actions. Las versiones oficiales se publican mediante etiquetas vX.Y.Z.

## Créditos
Se conservan las atribuciones y licencias de los recursos pixel art y tipografías reutilizados de Guardianes. CubaLife es un proyecto independiente y no está afiliado a BitLife.

La música ambiental original comienza al primer toque del jugador (por las restricciones de audio de Android) y puede silenciarse desde Ajustes.

## Novedades de CubaLife 2.6.0

- Música original de jazz caribeño iniciada automáticamente al primer toque, con volumen ambiental ligeramente aumentado.
- Eliminado el botón de música de los paquetes de parches; la banda sonora pertenece al juego.
- Nuevo paquete descargable con 40 acontecimientos cubanos y selección sin repetición hasta recorrer todo el conjunto.

- Ritmo de vida más pausado: cinco minutos por año en automático y límite global para no saltar años de varias vidas en segundos.
- Acontecimientos espontáneos durante la partida, sin depender únicamente del botón de pasar año.
- Amistades con nombres variados, confianza progresiva y relaciones/noviazgos que se desarrollan con el tiempo.
- 60 logros progresivos que requieren constancia: años vividos, formación, ahorros, amistades, relaciones y trabajo.
- Música ambiental original de jazz caribeño suave, generada dentro del juego y sin conexión.
- Preguntas y situaciones registradas para que no se repitan entre vidas en el mismo dispositivo.
- Eventos escolares, laborales, familiares y comunitarios ampliados con 20 acontecimientos nuevos descargables.
- Sistema judicial con investigaciones, testimonios, abogados, absoluciones y condenas de 1 a 20 años.
- Prisión con actividades, reducción de condena y una probabilidad de fuga del 24 %.
- Esperanza de vida variable entre 70 y 92 años como referencia, con posibilidad de superar esa edad y riesgos de muerte por decisiones peligrosas.
- Continuación de la historia familiar mediante uno de los hijos.

## Novedades de CubaLife 2.3.1

- Identificador Android: `com.sergiodev.cubalife`.
- Creación de vidas reparada y decisiones de acontecimientos con controles táctiles reforzados.
- Guardado de todas las vidas en almacenamiento privado Android, además de la copia local.
- Música ambiental opcional: volumen reducido, una sola reproducción por toque y botón para detenerla.
- Conserva el centro de parches y los paquetes de historias, anuncio de Duelistas de Cuba y música.

## Novedades de CubaLife 2.2.0

- Nuevo centro de parches descargables dentro del juego.
- Descarga automática al abrir CubaLife y botón manual en Ajustes.
- Los parches de contenido se guardan en el teléfono y se aplican sin instalar otra APK.
- Las actualizaciones del código nativo siguen requiriendo descargar e instalar una APK mediante Android.

## Novedades anteriores de CubaLife 2.1.0

- Ritmo de vida más pausado: cinco minutos por año en automático y límite global para no saltar años de varias vidas en segundos.
- Economía anual con gastos de necesidades, transporte, vivienda y familia.
- Personalidades y condiciones familiares iniciales variables.
- Acontecimientos positivos, adversos y situaciones sospechosas con consecuencias distintas.
