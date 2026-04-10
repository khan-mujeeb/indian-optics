export enum SpectacleType {
  Reading = "Reading",
  Distance = "Distance",
  Progressive = "Progressive",
  Sunglasses = "Sunglasses",
  Bifocal = "Bifocal",
}

export interface SpectacleRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  leftEye: string;
  rightEye: string;
  spectacleType: SpectacleType | string;
  price: number;
  createdAt: number;
  comment?: string;
}

export interface RecordInput {
  name: string;
  phone: string;
  date: string;
  leftEye: string;
  rightEye: string;
  spectacleType: string;
  price: number;
  comment?: string;
}

export interface ContactInput {
  name: string;
  phone: string;
  message: string;
}

export interface EyeReading {
  sphere: string;
  cylinder: string;
  axis: string;
  addition?: string;
}
