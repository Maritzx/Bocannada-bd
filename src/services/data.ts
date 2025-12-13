import { AreaDoc, SystemDoc } from '../types';

export const areasSeed: AreaDoc[] = [
  { id: 'vegetativo', name: 'Sala Vegetativo', notes: 'Incluye carpa 1x1' },
  { id: 'carpa', name: 'Carpa 1x1', notes: 'Esquejes y madres en sustrato' },
  { id: 'floracion', name: 'Sala Floración' },
];

export const systemsSeed: SystemDoc[] = [
  { id: 'veg-h8x1', name: 'Hidroponía 8x1', areaId: 'vegetativo' },
  { id: 'carpa-sustrato', name: 'Carpa esquejes', areaId: 'carpa', substrate: true },
  { id: 'flor-h8x1a', name: 'Hidroponía 8x1', areaId: 'floracion' },
  { id: 'flor-h8x1b', name: 'Hidroponía 8x1', areaId: 'floracion' },
  { id: 'flor-sustrato', name: 'Macetas sustrato', areaId: 'floracion', substrate: true },
];

export const pestMethods = ['Bacillus', 'Jabón potásico', 'Aceite de neem', 'Biocontrol'];
export const pestTypes = ['Araña roja', 'Trips', 'Mosca blanca', 'Oídio', 'Botritis'];

export const geneticTypes = ['THC', 'CBD', 'Mixta'] as const;
