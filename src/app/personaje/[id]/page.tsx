import Link from "next/link";
import { SingleCharacterResponse } from "@/types";

async function getCharacter(id: string) {
  const res = await fetch(`https://api.disneyapi.dev/character/${id}`);
  
  if (!res.ok) {
    throw new Error("No se pudo cargar el personaje");
  }

  const data: SingleCharacterResponse = await res.json();
  return data.data;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CharacterPage({ params }: PageProps) {
  const { id } = await params;

  const character = await getCharacter(id);

  return (
    <div className="min-h-screen p-4 sm:p-8 flex items-center justify-center bg-gradient-to-br from-slate-100 to-blue-100">
      <div className="w-full max-w-5xl">
        <Link
          href="/"
          className="inline-block mb-6 bg-white text-slate-700 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-slate-200 hover:shadow-lg transition-all duration-300"
        >
          ← Volver al listado
        </Link>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="w-full md:w-2/5">
            <div className="aspect-w-3 aspect-h-4">
              <img
                src={character.imageUrl || "https://via.placeholder.com/400"}
                alt={character.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          
          <div className="w-full md:w-3/5 p-8 sm:p-12 flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-4">
              {character.name}
            </h1>

            <div className="mt-6">
              <h3 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-500 pb-2 mb-4">
                Películas en las que aparece:
              </h3>

              {character.films && character.films.length > 0 ? (
                <ul className="space-y-2 text-slate-600">
                  {character.films.map((film, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="text-blue-500">◆</span>
                      <span>{film}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500 italic">
                  No hay registros de películas para este personaje.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
