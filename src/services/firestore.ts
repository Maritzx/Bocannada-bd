import {
  Timestamp,
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { FilterParams, GeneticDoc, PestDoc, ReadingDoc } from '../types';

export const collections = {
  areas: 'areas',
  systems: 'systems',
  readings: 'readings',
  pests: 'pests',
  genetics: 'genetics',
};

export async function addReading(payload: Omit<ReadingDoc, 'id' | 'createdAt'>) {
  await addDoc(collection(db, collections.readings), {
    ...payload,
    createdAt: Timestamp.now(),
  });
}

export async function addPest(payload: Omit<PestDoc, 'id'>) {
  await addDoc(collection(db, collections.pests), payload);
}

export async function addGenetic(payload: Omit<GeneticDoc, 'id'>) {
  await addDoc(collection(db, collections.genetics), payload);
}

export async function fetchLatestReadings(limitCount = 6) {
  const snap = await getDocs(
    query(collection(db, collections.readings), orderBy('createdAt', 'desc'), limit(limitCount))
  );
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data(), createdAt: doc.data().createdAt?.toDate?.()?.toISOString?.() })) as ReadingDoc[];
}

export async function fetchHistory(filters: FilterParams) {
  const constraints = [] as ReturnType<typeof where>[];
  if (filters.startDate) {
    constraints.push(where('date', '>=', filters.startDate));
  }
  if (filters.endDate) {
    constraints.push(where('date', '<=', filters.endDate));
  }
  if (filters.type) {
    constraints.push(where('type', '==', filters.type));
  }
  const [pestSnap, geneticsSnap] = await Promise.all([
    getDocs(query(collection(db, collections.pests), ...constraints)),
    getDocs(query(collection(db, collections.genetics), ...constraints)),
  ]);
  return {
    pests: pestSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as PestDoc[],
    genetics: geneticsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as GeneticDoc[],
  };
}

export async function fetchGenetics() {
  const snap = await getDocs(collection(db, collections.genetics));
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as GeneticDoc[];
}

export async function fetchPests() {
  const snap = await getDocs(collection(db, collections.pests));
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as PestDoc[];
}
