# Contexto: clon de la interfaz de Airbnb

> Borrador. Reescríbelo con tus palabras antes de entregar (el enunciado lo pide).

## Usuario
Una persona que planea un viaje y quiere encontrar dónde alojarse. Busca por destino o
tipo de lugar, compara precio y valoración, y revisa el detalle antes de reservar.

## Páginas y componentes

### Home (`/`)
Muestra la barra de navegación, el filtro por categorías y la cuadrícula de alojamientos.
Componentes: Navbar, Logo, SearchField, UserMenu, CategoryFilter, ListingGrid, ListingCard, Loader.

### Catálogo (`/catalog`)
Muestra el número de resultados, el orden por precio, las tarjetas y un área de mapa.
Componentes: Navbar, ResultsHeader, ListingCard, MapPlaceholder, Loader.

### Detalle (`/rooms/[id]`)
Muestra galería, cabecera, anfitrión, servicios y tarjeta de reserva.
Componentes: RoomDetail, PhotoGallery, RoomHeader, HostInfo, Amenities, BookingCard, GuestCounter.

## Especificaciones generadas desde capturas (375px)

Prompt usado con cada captura:

> Analiza esta captura móvil (375px) de Airbnb. Genera una especificación de componentes:
> nombre de cada componente, sus props con tipos TypeScript y su relación de layout dentro
> de la página. No escribas código todavía.

### Home
_Pegar aquí la respuesta del agente._

### Catálogo
_Pegar aquí la respuesta del agente._

### Detalle
_Pegar aquí la respuesta del agente._
