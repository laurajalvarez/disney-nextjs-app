
export interface Character {
  _id: number;
  name: string;
  imageUrl: string;
  films: string[];
}


export interface CharacterResponse {
  data: Character[];
}


export interface SingleCharacterResponse {
  data: Character;
}
