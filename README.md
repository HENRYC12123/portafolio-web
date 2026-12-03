# Portafolio · Desarrollo Web I

Portafolio grupal del semestre con los trabajos, prácticas y actividades de cada estudiante de la materia **Desarrollo Web I**. La página principal reúne una tarjeta por estudiante, y cada tarjeta lleva a su portafolio individual.

## Estudiantes

| Estudiante | Portafolio |
| --- | --- |
| Josué Berton Zambrana | [`portafolio-josue/`](portafolio-josue/index.html) |
| Guevara Pinto Juan Pablo | [`pablo-guevara/`](pablo-guevara/index.html) |
| Henry Camacho Araoz | [`henry-camacho/`](henry-camacho/index.html) |

## Estructura del proyecto

```
portafolio-web/
├── index.html            # Página principal con las tarjetas de los estudiantes
├── styles.css            # Estilos de la página principal
├── script.js             # Año actual, iniciales si falta la foto, animación de tarjetas
├── portafolio-josue/     # Portafolio de Josué
│   ├── index.html        # Portada + lista de actividades
│   ├── assets/           # css/, js/ e img/perfil.jpg
│   └── actividades/      # actividad01 … actividad16, cada una con index.html e img/
├── pablo-guevara/        # Portafolio de Juan Pablo
└── henry-camacho/        # Portafolio de Henry
    ├── index.html        # Portada + lista de actividades
    ├── assets/
    │   ├── p3r.css       # Estilos (inspirados en Persona 3 Reload)
    │   ├── p3r.js        # Menú móvil y sección activa en la barra
    │   └── fonts/        # Fuente Archivo (licencia OFL incluida)
    └── actividades/
        └── actividadNN/  # Una carpeta por actividad
            ├── index.html
            └── img/      # Captura y archivos entregados
```

## Cómo verlo en tu computadora

Abre `index.html` con el navegador, o levanta un servidor local desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

y entra a `http://localhost:8000`.

## Portafolio de Henry

La portada presenta una introducción, las tecnologías con las que trabaja (HTML, CSS, JavaScript, GitHub, Cisco Packet Tracer y C++) y las actividades del semestre. Se llega desde el botón **Ver portafolio** de su tarjeta en la página principal, y desde cualquier página se puede volver al portafolio grupal con el logo **DWI.**

### Actividades

La numeración que se ve en la página es seguida: solo se muestran las actividades que existen, y el número se asigna por orden. Por eso el número mostrado puede ser distinto al de la carpeta.

| N.º | Tema | Carpeta |
| --- | --- | --- |
| 01 | Tipos de hosting | `actividad02` |
| 02 | Servidor Proxy | `actividad03` |
| 03 | CSS y style | `actividad05` |
| 04 | Modelo de cajas | `actividad06` |
| 05 | Creación de cuentas (GitLab y GitHub) | `actividad08` |
| 06 | Repositorio Git | `actividad09` |
| 07 | Alternativas a Git y GitHub | `actividad10` |
| 08 | Bootstrap 1 | `actividad11` |
| 09 | Bootstrap 2 (grillas) | `actividad12` |
| 10 | Bootstrap local | `actividad13` |
| 11 | Repositorio compartido | `actividad16` |

### Agregar, quitar o cambiar una actividad

Las tarjetas se generan desde la lista `actividades` que está dentro de `henry-camacho/index.html`, en la zona marcada como editable:

```js
{ carpeta: "actividad02", etiqueta: "TIPOS DE HOSTING", descripcion: "...", captura: "captura.png" }
```

| Campo | Qué es |
| --- | --- |
| `carpeta` | Carpeta de la actividad dentro de `actividades/` |
| `etiqueta` | Texto pequeño que se ve arriba de la tarjeta |
| `titulo` | Opcional. Si no se pone, sale "Primera actividad", "Segunda actividad", etc. |
| `descripcion` | Párrafo de la tarjeta |
| `captura` | Nombre de la imagen dentro de `img/` de esa carpeta |

- **Quitar** una actividad: borra su línea. Las siguientes suben y se renumeran solas.
- **Agregar** una: copia una línea, cambia los datos y crea su carpeta con `index.html` e `img/`.
- Si cambias el orden o quitas una, actualiza también el texto "ACTIVIDAD NN" que aparece dentro de la página de cada actividad para que coincida con el número de la tarjeta.

### Detalles a tener en cuenta

- Los nombres de archivo distinguen mayúsculas y minúsculas en GitHub Pages y en Linux (`Captura.png` no es lo mismo que `captura.png`). Si una captura no aparece, revisa que el nombre en el código sea idéntico al del archivo.
- Si falta la imagen de una tarjeta, se muestra el aviso "CAPTURA POR AGREGAR".

## Diseño

El portafolio de Henry está inspirado en la interfaz de **Persona 3 Reload**: azules intensos y cian, tipografía ancha e inclinada, formas angulares tipo recorte de papel, luna llena en la portada y selección animada en menús y tarjetas. Respeta la preferencia de "reducir movimiento" del sistema. Está pensado para verse bien en computadora y en celular.

## Tecnologías

- HTML, CSS y JavaScript sin librerías ni frameworks
- Fuente [Archivo](https://github.com/Omnibus-Type/Archivo), incluida en el proyecto (licencia SIL OFL 1.1)
- Git y GitHub para el control de versiones

## Autor

**Henry Camacho Araoz**, estudiante de ingeniería de sistemas.
GitHub: [@HENRYC12123](https://github.com/HENRYC12123)
