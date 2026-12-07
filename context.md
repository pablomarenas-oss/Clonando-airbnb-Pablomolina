# Contexto: clon de la interfaz de Airbnb

## El proyecto
Voy a reconstruir tres vistas de Airbnb con Next.js 16, TypeScript y Tailwind CSS.
El objetivo es entender qué componentes necesita una plataforma de alojamiento,
qué datos usa cada uno y cómo se conectan las vistas. Diseño primero para móvil
(375px) y después adapto a escritorio (desde 768px).

## Usuario
Mi usuario es una persona que está planificando un viaje, normalmente desde el
celular. Quiere encontrar un lugar donde quedarse sin perder tiempo: buscar por
destino, filtrar por tipo de alojamiento, comparar precios y valoraciones, y
revisar fotos, anfitrión y servicios antes de decidir si reserva.

## Páginas y componentes

### Home (`/`)
Es la puerta de entrada. El usuario busca y filtra por categoría, y los resultados
cambian mientras escribe.
Componentes: Navbar, SearchField, CategoryFilter, ListingGrid, ListingCard,
PriceInfoBanner, BottomNav, Loader, SectionHeader, Logo, UserMenu, HeartIcon.

### Catálogo (`/catalog`)
Sirve para comparar. Muestra cuántos resultados hay, permite ordenar por precio y
tiene un área de mapa (debajo en móvil, a la derecha en escritorio).
Componentes: Navbar, ResultsHeader, ListingCard, MapPlaceholder, BottomNav, Loader, HeartIcon.

### Detalle (`/rooms/[id]`)
Es donde se toma la decisión. Muestra galería de fotos, cabecera, valoración,
anfitrión, servicios y la tarjeta de reserva con contador de huéspedes.
Componentes: RoomView, RoomDetail, PhotoGallery, RoomHeader, RatingSummary,
HostInfo, Amenities, BookingCard, GuestCounter.

## Decisiones
- Los datos son de ejemplo y la carga se simula con `useEffect` y `setTimeout`.
- Las fotos son placeholders, no uso imágenes de Airbnb.
- No uso librerías de componentes, solo Tailwind y componentes propios.
- El mapa es un placeholder; el mapa real y el selector de fechas son opcionales
  y quedaron fuera.

## Especificaciones generadas desde capturas

Prompt usado con cada captura (`docs/captures/airbnb-home-375.png`,
`docs/captures/airbnb-catalogo-375.png` y `docs/captures/airbnb-detalle-375.png`):

> Analiza esta captura móvil (375px) de Airbnb. Genera una especificación de componentes:
> nombre de cada componente, sus props con tipos TypeScript y su relación de layout dentro
> de la página. No escribas código todavía.

### Home
Captura: `docs/captures/airbnb-home-375.png`. No hay cabecera con logo: la página
empieza con la búsqueda.

**Árbol de layout (una columna a ancho completo):**
```
HomePage
├─ SearchPill                      (arriba, píldora centrada con sombra)
├─ CategoryTabs                    (fila con scroll horizontal, chips con icono)
├─ ListingSection × N              (apiladas en vertical)
│   ├─ SectionHeader               (título de 2 líneas + botón circular "→")
│   └─ HorizontalScroller          (carrusel horizontal; la 3.ª tarjeta queda cortada)
│       └─ ListingCard | ExperienceCategoryCard
├─ PriceInfoBanner                 (aviso flotante encima del BottomNav)
└─ BottomNav                       (fijo abajo: Explora · Favoritos · Iniciar sesión)
```

**Componentes y props:**
```ts
interface SearchPillProps {
  placeholder: string;              // "Empieza la búsqueda"
  onClick: () => void;              // abre la búsqueda; no es un input
}

interface CategoryTab { id: string; label: string; icon: string }
interface CategoryTabsProps {
  tabs: CategoryTab[];              // Todo, Alojamientos, Experiencias…
  activeId: string;                 // activo = chip con fondo gris y borde
  onSelect: (id: string) => void;
}

interface SectionHeaderProps {
  title: string;                    // "Escapadas de fin de semana cerca de ti"
  onSeeMore?: () => void;           // botón circular con flecha →
}

interface ListingSectionProps {
  title: string;
  onSeeMore?: () => void;
  children: React.ReactNode;        // contenido del HorizontalScroller
}

interface HorizontalScrollerProps {
  children: React.ReactNode;        // ítems de ancho fijo (~2,2 visibles)
}

interface ListingCardProps {
  id: string;
  imageUrl: string;
  title: string;                    // "Cabaña en Navidad"
  totalPrice: number;               // 275000
  currency: string;                 // "CLP"
  nights: number;                   // "por 2 noches"
  rating: number;                   // 4.89
  badge?: string;                   // "Favorito entre huéspedes" (truncado)
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void; // corazón arriba a la derecha
  variant?: "compact" | "full";     // compact en Home, full en Catálogo
}

interface ExperienceCategoryCardProps {
  imageUrl: string;
  label: string;                    // "Experiencias culturales", "Al aire libre"…
  href: string;
}

interface PriceInfoBannerProps {
  message: string;                  // "Los precios incluyen todas las tarifas"
  icon?: React.ReactNode;           // etiqueta rosa
}

type BottomNavItemId = "explore" | "favorites" | "login";
interface BottomNavItem { id: BottomNavItemId; label: string; icon: React.ReactNode; href: string }
interface BottomNavProps {
  items: BottomNavItem[];           // Explora · Favoritos · Iniciar sesión
  activeId: BottomNavItemId;        // activo en rosa
}
```

**Layout:** todo va en una columna con ~24px de margen lateral. En la captura los
carruseles llegan al borde derecho para que se note que hay scroll. `PriceInfoBanner`
y `BottomNav` son `fixed` abajo, con el banner encima de la barra.

**Qué se implementó y qué no:**
- Sí: búsqueda en forma de píldora (sigue siendo un input, filtra al escribir),
  categorías como chips, `SectionHeader` con → hacia `/catalog`, tarjeta con
  corazón e insignia, `PriceInfoBanner` flotante y `BottomNav`.
- No: sin `HorizontalScroller`. El enunciado exige una sola columna en móvil, así
  que `ListingGrid` apila las tarjetas a ancho completo (`grid-cols-1`) y pasa a 3–4
  columnas en escritorio. Además: una sola sección en vez de varias, sin
  `ExperienceCategoryCard`, sin fotos reales (placeholders con emoji), precio por
  noche en vez de total por 2 noches, y el corazón, Favoritos e Iniciar sesión solo
  se ven, no hacen nada.

### Catálogo
Captura: `docs/captures/airbnb-catalogo-375.png`. El mapa ocupa toda la pantalla y
la lista va encima, en una hoja inferior (bottom sheet).

**Árbol de layout:**
```
CatalogPage
├─ SearchSummaryBar                (fila: botón ←, píldora de resumen, botón filtros)
├─ FilterChips                     (fila con scroll horizontal)
├─ MapView                         (fondo, ocupa el resto de la pantalla)
│   └─ PriceMarker × N             (píldoras blancas con precio)
├─ BottomSheet                     (encima del mapa, esquinas redondeadas y tirador)
│   ├─ PriceInfoBanner             (mismo componente que en Home, sin flotar)
│   └─ ListingCard (variant="full") × N
│       └─ ImageCarousel           (puntos de paginación + insignia + corazón)
└─ BottomNav                       (mismo componente que en Home)
```

**Componentes y props:**
```ts
interface SearchSummaryBarProps {
  title: string;                    // "Alojamientos en Pucón"
  subtitle: string;                 // "Cualquier fecha · ¿Cuántos?"
  onBack: () => void;
  onOpenSearch: () => void;
  onOpenFilters: () => void;
}

interface FilterChip { id: string; label: string }
interface FilterChipsProps {
  chips: FilterChip[];              // "Se permiten mascotas", "Estacionamiento gratuito"…
  selectedIds: string[];            // selección múltiple
  onToggle: (id: string) => void;
}

interface MapMarker { id: string; lat: number; lng: number; price: number; currency: string }
interface MapViewProps {
  center: { lat: number; lng: number };
  markers: MapMarker[];
  selectedId?: string;
  onMarkerClick: (id: string) => void;
}

interface PriceMarkerProps {
  price: number;                    // "$50,000 CLP"
  currency: string;
  isSelected?: boolean;
  onClick: () => void;
}

interface BottomSheetProps {
  children: React.ReactNode;
  snap?: "peek" | "half" | "full"; // en la captura: ~mitad
  onSnapChange?: (snap: "peek" | "half" | "full") => void;
}

interface ImageCarouselProps {
  images: string[];
  alt: string;
  badge?: string;                   // "Favorito entre huéspedes"
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

// ListingCard usa las mismas props que en Home con variant="full" y añade:
interface ListingCardFullExtras {
  images: string[];                 // carrusel en vez de una sola imagen
  type: string;                     // "Apartamento en Pucón"
  subtitle: string;                 // "Bello y Elegante Departamento en…" (1 línea con elipsis)
  reviewCount: number;              // "★ 4.94 (89)"
}
```

**Layout:** `SearchSummaryBar` y `FilterChips` van fijos arriba y `MapView` queda
detrás. `BottomSheet` cubre desde ~55% de la altura hacia abajo y tiene scroll
propio; `BottomNav` va fijo abajo. La tarjeta ocupa todo el ancho menos el margen.

**Qué se implementó y qué no:**
- Sí: `ResultsHeader` con el aspecto de `SearchSummaryBar` (← a Home, píldora con
  "Alojamientos / N resultados · Cualquier fecha"), orden por precio como chip,
  `PriceInfoBanner` en línea, `ListingCard` `full` (foto 4:3, insignia, corazón,
  puntos y "★ 4.94 (89)") y `BottomNav`.
- No: el mapa sigue siendo un placeholder debajo de las tarjetas en móvil (sin
  `MapView`, marcadores ni `BottomSheet`, por decisión), sin `FilterChips` ni botón
  de filtros, y sin carrusel de fotos en la tarjeta (solo puntos).

### Detalle
Captura: `docs/captures/airbnb-detalle-375.png`. No hay navbar global: la galería
llega hasta arriba y la barra de reserva queda fija abajo.

**Árbol de layout:**
```
RoomPage
├─ PhotoHero                       (imagen de borde a borde, ~40% de la altura)
│   ├─ IconButton ←                (arriba a la izquierda)
│   ├─ IconButton compartir + ♡    (arriba a la derecha)
│   └─ PhotoCounter "1 / 84"       (abajo a la derecha)
├─ RoomContent                     (tarjeta blanca con esquinas superiores redondeadas, encima de la foto)
│   ├─ RoomHeader                  (título centrado + subtítulo + capacidad)
│   ├─ RatingSummary               (valoración · insignia con laureles · nº reseñas)
│   ├─ Divider
│   └─ HighlightList
│       └─ HighlightItem × N       (icono + título + descripción)
└─ StickyBookingBar                (fija abajo: texto + rating + botón con degradado)
```

**Componentes y props:**
```ts
interface PhotoHeroProps {
  images: string[];
  currentIndex: number;
  totalCount: number;               // 84 (puede ser > images.length)
  onBack: () => void;
  onShare: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

interface IconButtonProps {
  icon: React.ReactNode;
  ariaLabel: string;
  onClick: () => void;              // círculo blanco translúcido
}

interface RoomHeaderProps {
  title: string;                    // "Bello y Elegante Departamento en Condominio Pucón."
  propertySummary: string;          // "Alojamiento entero: vivienda rentada en Pucón, Chile"
  capacity: {
    guests: number;                 // 2 huéspedes
    bedrooms: number;               // 1 habitación
    beds: number;                   // 1 cama
    baths: number;                  // 1 baño
  };
}

interface RatingSummaryProps {
  rating: number;                   // 4,94 + 5 estrellas
  reviewCount: number;              // 89 Reseñas
  isGuestFavorite: boolean;         // insignia "Favorito entre huéspedes" con laureles
}

interface Highlight { icon: React.ReactNode; title: string; description: string }
interface HighlightItemProps extends Highlight {}
interface HighlightListProps {
  highlights: Highlight[];          // "Ubicación céntrica en Pucón", "Piscinas compartidas y zonas verdes"…
}

interface StickyBookingBarProps {
  priceLabel?: string;              // sin fechas: "Agrega las fechas para ver los precios"
  rating: number;                   // ★ 4.94
  ctaLabel: string;                 // "Comprobar disponibilidad"
  onCtaClick: () => void;           // botón ancho completo, degradado rosa→rojo
}
```

**Layout:** `PhotoHero` va arriba de borde a borde. `RoomContent` se monta sobre la
parte baja de la foto (margen negativo + `rounded-t-3xl`). La cabecera va centrada
y los destacados alineados a la izquierda. En vez de una tarjeta lateral,
`StickyBookingBar` es una barra `fixed bottom-0` con borde superior.

**Qué se implementó y qué no:**
- Sí: `PhotoGallery` de borde a borde con ←, compartir, ♡, flechas ‹ › y contador
  encima; contenido en tarjeta redondeada sobre la foto; `RoomHeader` centrado;
  `RatingSummary` (nota, laureles si la valoración es ≥ 4.9, reseñas); `Amenities` con
  iconos en recuadros; `BookingCard` como barra fija en móvil (precio, ★, botón con
  degradado) y tarjeta lateral en escritorio.
- No: sin `HighlightList` (los datos no tienen destacados), capacidad solo como
  "Hasta N huéspedes" (no hay habitaciones/camas/baños en los datos), el botón dice
  "Reservar" y muestra el precio en vez de "Agrega las fechas…", compartir y ♡
  no hacen nada, y se mantiene `GuestCounter` en la página.
