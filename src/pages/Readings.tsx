import { FormEvent, useState } from 'react';
import { areasSeed, systemsSeed } from '../services/data';
import { addReading } from '../services/firestore';

const initialState = {
  areaId: 'vegetativo',
  systemId: 'veg-h8x1',
  airTemp: '',
  airHumidity: '',
  ec: '',
  ph: '',
  orp: '',
  waterTemp: '',
};

export default function Readings() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await addReading({
        areaId: form.areaId,
        systemId: form.systemId,
        airTemp: Number(form.airTemp),
        airHumidity: Number(form.airHumidity),
        ec: Number(form.ec),
        ph: Number(form.ph),
        orp: Number(form.orp),
        waterTemp: form.waterTemp ? Number(form.waterTemp) : undefined,
      });
      setStatus('Lectura guardada en Firestore');
      setForm(initialState);
    } catch (error) {
      console.error(error);
      setStatus('No se pudo guardar. Revisá la configuración de Firebase.');
    }
  };

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="small">Parámetros ambientales</p>
          <h2>Registro de lecturas</h2>
        </div>
      </div>

      <form className="card" onSubmit={onSubmit}>
        <div className="form-grid">
          <div>
            <label className="label">Área</label>
            <select
              className="select"
              value={form.areaId}
              onChange={(e) => setForm({ ...form, areaId: e.target.value })}
            >
              {areasSeed.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Sistema</label>
            <select
              className="select"
              value={form.systemId}
              onChange={(e) => setForm({ ...form, systemId: e.target.value })}
            >
              {systemsSeed
                .filter((system) => system.areaId === form.areaId)
                .map((system) => (
                  <option key={system.id} value={system.id}>
                    {system.name}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="label">Temperatura aire (°C)</label>
            <input
              required
              type="number"
              step="0.1"
              className="input"
              value={form.airTemp}
              onChange={(e) => setForm({ ...form, airTemp: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Humedad (%)</label>
            <input
              required
              type="number"
              className="input"
              value={form.airHumidity}
              onChange={(e) => setForm({ ...form, airHumidity: e.target.value })}
            />
          </div>
          <div>
            <label className="label">EC</label>
            <input
              required
              type="number"
              step="0.01"
              className="input"
              value={form.ec}
              onChange={(e) => setForm({ ...form, ec: e.target.value })}
            />
          </div>
          <div>
            <label className="label">pH</label>
            <input
              required
              type="number"
              step="0.01"
              className="input"
              value={form.ph}
              onChange={(e) => setForm({ ...form, ph: e.target.value })}
            />
          </div>
          <div>
            <label className="label">ORP</label>
            <input
              required
              type="number"
              className="input"
              value={form.orp}
              onChange={(e) => setForm({ ...form, orp: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Temperatura agua (opcional)</label>
            <input
              type="number"
              step="0.1"
              className="input"
              value={form.waterTemp}
              onChange={(e) => setForm({ ...form, waterTemp: e.target.value })}
            />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn" type="submit">
            Guardar lectura
          </button>
        </div>
        {status && <p className="small">{status}</p>}
      </form>
    </div>
  );
}
