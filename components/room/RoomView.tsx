"use client";

import { useParams } from "next/navigation";
import { Loader } from "@/components/shared/Loader";
import { rooms } from "@/data/rooms";
import { useSimulatedLoad } from "@/hooks/useSimulatedLoad";
import { RoomDetail } from "./RoomDetail";

export const RoomView = () => {
  const { id } = useParams<{ id: string }>();
  const { data: room, isLoading } = useSimulatedLoad(id, () => rooms.find((item) => item.id === id));

  if (isLoading) return <Loader />;
  if (!room) return <p>No encontramos ese alojamiento.</p>;
  return <RoomDetail key={room.id} room={room} />;
};
