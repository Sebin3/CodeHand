## HandCode – Diagramas

### Diagrama general del proyecto
```mermaid
flowchart TD
  A[Usuario abre HandCode] --> B[React Router en App]
  B --> C[HomePage]
  B --> D[CameraPage]
  B --> E[Nosotros desde Navbar]

  C --> F[ProfessionalBanner y secciones]
  C --> G[Footer]

  D --> H[Activar Camara]
  D --> I[Inicializar MediaPipe Hands]
  D --> J[Dibujar landmarks en canvas]
  D --> K[Preparar landmarks en arreglo]
  D --> L[Intervalo de envio]

  L --> M[POST al Backend predict]
  M --> N[Backend parsea JSON]
  N --> O[Preprocesar landmarks]
  O --> P[Modelo ML clasifica letra]
  P --> Q[Respuesta prediction y confidence]

  Q --> R[Actualizar UI resultado]
  R --> S[Actualizar historial reciente]
  S --> T[Boton Limpiar historial]

  D --> U[Boton Senas y Modal Abecedario]
  U --> V[Zoom Pan Reset]

  E --> G
  F --> G
```

### Flujo detallado de Camara y Backend
```mermaid
flowchart LR
  subgraph Frontend CameraPage
    A1[Click Activar Camara] --> A2[getUserMedia permisos]
    A2 --> A3[Video]
    A3 --> A4[MediaPipe Hands]
    A4 --> A5[Canvas dibujar landmarks]
    A4 --> A6[Extraer landmarks xyz]
    A6 --> A7[Intervalo SEND_INTERVAL]
    A7 --> A8[fetch POST predict con landmarks]
    A8 --> A9[Actualizar prediction confidence]
    A9 --> A10[Agregar a historial]
    A10 --> A11[Boton Limpiar historial]
    A9 --> A12[Mostrar resultado actual]
    A3 --> A13[Boton Senas Modal abecedario]
  end

  subgraph Backend Render
    B1[predict] --> B2[Parse JSON]
    B2 --> B3[Preprocesar]
    B3 --> B4[Modelo ML]
    B4 --> B5[Devolver prediction confidence]
  end

  A8 --> B1
  B5 --> A9
```

### Diagrama de secuencia
```mermaid
sequenceDiagram
  participant U as Usuario
  participant FE as Frontend CameraPage
  participant MP as MediaPipe Hands
  participant BE as Backend predict

  U->>FE: Click Activar Camara
  FE->>FE: getUserMedia e inicializar video
  FE->>MP: Enviar frames
  MP-->>FE: Landmarks xyz
  FE->>FE: Dibujar en canvas
  FE->>BE: POST predict {landmarks}
  BE-->>FE: {prediction, confidence}
  FE->>FE: Actualizar UI e historial
  U->>FE: Click Senas
  FE->>FE: Abrir modal abecedario
  U->>FE: Click Limpiar
  FE->>FE: Vaciar historial
```
