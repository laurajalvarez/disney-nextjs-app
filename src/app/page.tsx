import Link from "next/link";
import { CharacterResponse } from "@/types"; 

async function getCharacters() {
  const res = await fetch("https://api.disneyapi.dev/character");
  
  if (!res.ok) {
    throw new Error("Error al obtener los personajes");
  }

  const data: CharacterResponse = await res.json();
  return data.data;
}

export default async function Home() {
  const characters = await getCharacters();

  const characterList = characters.slice(0, 20);

  return (
    <main className="min-h-screen p-8 font-sans">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-600">
        Disney Wiki
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 container mx-auto">
        {characterList.map((character) => (
          <Link
            key={character._id}
            href={`/personaje/${character._id}`} // Enlace a la ruta dinámica
            className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white"
          >
            <div className="aspect-square w-full relative overflow-hidden bg-gray-100">
              <img
                src={character.imageUrl || "https://via.placeholder.com/300"}
                alt={character.name}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {character.name}
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                Ver detalles →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

