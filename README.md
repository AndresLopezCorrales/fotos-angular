# Fotos App

> Galería de fotos con likes — Angular + TypeScript

---

## Web Page Deployed

- https://fotos-angular.netlify.app/

---

## Screenshots

<img src="./src/app/img/main.png" alt="Captura" width="500" />
<img src="./src/app/img/agregar.png" alt="Captura" width="500" />
<img src="./src/app/img/modal.png" alt="Captura" width="500" />

---

## Descripción

Fotos App es una SPA construida con Angular que permite gestionar una galería de fotos. Cada foto puede recibir likes y ser eliminada. Los datos persisten en el navegador mediante `localStorage`, por lo que sobreviven recargas de página.

---

## Características

- Agregar fotos con nombre y URL de imagen (o placeholder por defecto)
- Dar like a fotos individualmente con contador en tiempo real
- Eliminar fotos de la galería
- Contador global de likes totales
- Vista ampliada de cada foto en un modal
- Persistencia de datos con `localStorage`
- Validación de formulario (nombre obligatorio, máx. 50 caracteres)
- Diseño responsive con grid adaptable

---

## Stack Tecnológico

| Tecnología   | Uso                                        |
| ------------ | ------------------------------------------ |
| Angular 17+  | Framework principal, standalone components |
| TypeScript   | Tipado estático en todo el proyecto        |
| FormsModule  | Binding bidireccional con `ngModel`        |
| CommonModule | Directivas `*ngIf`, `*ngFor`               |
| localStorage | Persistencia sin backend                   |
| CSS puro     | Estilos con variables, grid y animaciones  |
| SVG inline   | Íconos sin dependencias externas           |

---

## Estructura del Proyecto

```
src/
├── app/
│   ├── fotos/
│   │   ├── model/
│   │   │   └── fotos.model.ts        # Interfaz Foto
│   │   ├── service/
│   │   │   └── fotos.service.ts      # CRUD con localStorage
│   │   ├── fotos.ts                  # FotoComponent
│   │   ├── fotos.html                # Template de la tarjeta
│   │   └── fotos.css                 # Estilos de la tarjeta
│   ├── app.ts                        # AppComponent (lógica principal)
│   ├── app.html                      # Template principal + modales
│   └── app.css                       # Estilos globales
└── main.ts
```

---

## Instalación y Uso

### Prerrequisitos

- Node.js 18+
- Angular CLI 17+ → `npm install -g @angular/cli`

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/AndresLopezCorrales/fotos-angular.git
cd fotos-angular

# 2. Instalar dependencias
npm install

# 3. Servidor de desarrollo
ng serve
```

Abre [http://localhost:4200](http://localhost:4200) en tu navegador.

```bash
# Build de producción
ng build
```

---

## Modelo de Datos

```typescript
// fotos.model.ts
export interface Foto {
  id: string; // UUID único (crypto.randomUUID())
  nombre: string; // Nombre de la foto (máx. 50 chars)
  imagen: string; // URL de imagen o placeholder
  likes: number; // Contador de likes
}
```

---

## Componentes

### `AppComponent` — `app.ts`

Componente raíz y controlador principal. Gestiona el estado global de la aplicación.

- Carga y persiste fotos vía `FotoService`
- Controla apertura/cierre de modales (formulario y vista)
- Expone `totalLikes` como getter computado
- Valida el formulario antes de agregar

### `FotoComponent` — `fotos/fotos.ts`

Componente presentacional que recibe una foto y emite eventos al padre.

| Propiedad            | Tipo                   | Descripción              |
| -------------------- | ---------------------- | ------------------------ |
| `@Input() foto`      | `Foto`                 | Objeto foto a renderizar |
| `@Output() like`     | `EventEmitter<void>`   | Emite al dar like        |
| `@Output() ver`      | `EventEmitter<void>`   | Emite al abrir la foto   |
| `@Output() eliminar` | `EventEmitter<string>` | Emite el ID al eliminar  |

---

## Servicio: `FotoService`

Servicio injectable (`providedIn: 'root'`) que abstrae la capa de persistencia.

```typescript
obtener(): Foto[]             // Lee y parsea el array desde localStorage
guardar(fotos: Foto[]): void  // Serializa y guarda el array completo
```

---

## Scripts disponibles

| Comando    | Descripción                                |
| ---------- | ------------------------------------------ |
| `ng serve` | Servidor de desarrollo en `localhost:4200` |
| `ng build` | Build de producción en `/dist`             |
| `ng test`  | Tests unitarios con Karma                  |
| `ng lint`  | Análisis estático del código               |
