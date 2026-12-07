// Especificación (visión → componentes): ver context.md, sección "Detalle".
import Link from "next/link";
import { Suspense } from "react";
import { RoomView } from "@/components/room/RoomView";
import { Loader } from "@/components/shared/Loader";
import { Navbar } from "@/components/shared/Navbar";

const RoomPage = () => (
  <>
    <Navbar />
    <main className="mx-auto max-w-4xl space-y-4 px-4 py-4">
      <Link href="/catalog" className="inline-block text-sm font-medium underline">
        ← Volver al catálogo
      </Link>
      {/* Suspense: Next 16 lo exige al leer la URL desde un componente cliente */}
      <Suspense fallback={<Loader />}>
        <RoomView />
      </Suspense>
    </main>
  </>
);

export default RoomPage;
