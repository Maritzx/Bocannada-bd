export type Area = 'Sala Vegetativo' | 'Carpa 1x1' | 'Sala Floración';
export type SystemType = 'Hidroponía 8x1' | 'Macetas sustrato' | 'Carpa esquejes';

export interface AreaDoc {
  id: string;
  name: Area;
  notes?: string;
}

export interface SystemDoc {
  id: string;
  name: SystemType;
  areaId: string;
  substrate?: boolean;
}

export interface ReadingDoc {
  id: string;
  areaId: string;
  systemId: string;
  airTemp: number;
  airHumidity: number;
  ec: number;
  ph: number;
  orp: number;
  waterTemp?: number;
  createdAt: string;
}

export interface PestDoc {
  id: string;
  date: string;
  pest: string;
  method: string;
  systemId: string;
  notes?: string;
}

export interface GeneticDoc {
  id: string;
  name: string;
  type: 'THC' | 'CBD' | 'Mixta';
  breeder: string;
  traits: string;
  references?: string;
}

export interface FilterParams {
  startDate?: string;
  endDate?: string;
  type?: string;
}
