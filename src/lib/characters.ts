import { CharacterId } from "./types";

export interface CharacterInfo {
  id: CharacterId;
  label: string;
}

export const CHARACTERS: CharacterInfo[] = [
  { id: "boy-buzz", label: "Buzz cut" },
  { id: "boy-curly", label: "Curly" },
  { id: "boy-glasses", label: "Glasses" },
  { id: "boy-mohawk", label: "Mohawk" },
  { id: "girl-pigtails", label: "Pigtails" },
  { id: "girl-long-wavy", label: "Long wavy" },
  { id: "girl-bob-clip", label: "Bob with clip" },
  { id: "girl-curly-puff", label: "Curly puff" },
];
