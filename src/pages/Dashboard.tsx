import { useMemo } from 'react';
import { StatsCard } from '../components/StatsCard';
import { useAsync } from '../hooks/useAsync';
import { fetchGenetics, fetchLatestReadings, fetchPests } from '../services/firestore';
import { ReadingDoc } from '../types';

const sampleReadings: ReadingDoc[] = [
  {
    id: 'demo-1',
    areaId: 'vegetativo',
    systemId: 'veg-h8x1',
    airTemp: 24.5,
    airHumidity: 62,
    ec: 1.4,
    ph: 5.8,
    orp: 310,
    waterTemp: 21,
    createdAt: new Date().toISOString(),
  },
];

function formatReading(reading: ReadingDoc) {
  return `${reading.airTemp}°C | ${reading.airHumidity}% HR | EC ${reading.ec} | pH ${reading.ph}`;
}

export default function Dashboard() {
  const { data: readings } = useAsync(
    () =>
      fetchLatestReadings(6).catch(() => {
        return sampleReadings;
      }),
    []
  );

  const { data: pests } = useAsync(() => fetchPests().catch(() => []), []);
  const { data: genetics } = useAsync(() => fetchGenetics().catch(() => []), []);

  const averages = useMemo(() => {
    const list = readings ?? sampleReadings;
    if (!list.length) return { temp: 0, hum: 0, ec: 0, ph: 0 };
    const total = list.reduce(
      (acc, curr) => {
        acc.temp += curr.airTemp;
        acc.hum += curr.airHumidity;
        acc.ec += curr.ec;
        acc.ph += curr.ph;
        return acc;
      },
      { temp: 0, hum: 0, ec: 0, ph: 0 }
    );
    return {
      temp: Number((total.temp / list.length).toFixed(1)),
      hum: Number((total.hum / list.length).toFixed(1)),
      ec: Number((total.ec / list.length).toFixed(2)),
      ph: Number((total.ph / list.length).toFixed(2)),
    };
  }, [readings]);

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="small">Control integral</p>
          <h2>Dashboard general</h2>
        </div>
        <span className="badge">Firebase + React</span>
      </div>

      <div className="card-grid">
        <StatsCard title="Temperatura aire" value={`${averages.temp} °C`} subtitle="Promedio últimas lecturas" />
        <StatsCard title="Humedad" value={`${averages.hum}%`} subtitle="Promedio últimas lecturas" />
        <StatsCard title="EC" value={averages.ec} subtitle="Solución nutritiva" />
        <StatsCard title="pH" value={averages.ph} subtitle="Solución nutritiva" />
        <StatsCard
          title="Controles preventivos"
          value={(pests?.length ?? 0).toString()}
          subtitle="Registros totales"
          accent="Plagas"
        />
        <StatsCard
          title="Genéticas cargadas"
          value={(genetics?.length ?? 0).toString()}
          subtitle="Banco vivo"
          accent="Biblioteca"
        />
      </div>

      <section className="card" style={{ marginTop: '1.5rem' }}>
        <div className="page-title" style={{ marginBottom: '0.5rem' }}>
          <div>
            <p className="small">Últimos parámetros</p>
            <h3>Lecturas recientes</h3>
          </div>
        </div>
        <div className="status-grid">
          {(readings ?? sampleReadings).map((reading) => (
            <div key={reading.id} className="status">
              <strong>{reading.systemId}</strong>
              <p className="small">{formatReading(reading)}</p>
              <p className="small" style={{ color: '#0f172a' }}>
                {new Date(reading.createdAt).toLocaleString('es-AR', {
                  hour: '2-digit',
                  minute: '2-digit',
                  day: '2-digit',
                  month: 'short',
                })}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
