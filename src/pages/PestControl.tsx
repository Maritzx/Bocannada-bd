import { FormEvent, useState } from 'react';
import { pestMethods, pestTypes, systemsSeed } from '../services/data';
import { addPest } from '../services/firestore';

const initialState = {
  date: new Date().toISOString().substring(0, 10),
  pest: pestTypes[0],
  method: pestMethods[0],
  systemId: systemsSeed[0].id,
  notes: '',
};

export default function PestControl() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await addPest(form);
      setStatus('Registro de control guardado');
      setForm(initialState);
    } catch (error) {
      console.error(error);
      setStatus('No se pudo guardar. Confirmá credenciales de Firebase.');
    }
  };

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="small">Control preventivo</p>
          <h2>Aplicaciones y seguimiento</h2>
        </div>
      </div>

      <form className="card" onSubmit={onSubmit}>
        <div className="form-grid">
          <div>
            <label className="label">Fecha</label>
            <input
              required
              type="date"
              className="input"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Plaga</label>
            <select
              className="select"
              value={form.pest}
              onChange={(e) => setForm({ ...form, pest: e.target.value })}
            >
              {pestTypes.map((pest) => (
                <option key={pest}>{pest}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Método / producto</label>
            <select
              className="select"
              value={form.method}
              onChange={(e) => setForm({ ...form, method: e.target.value })}
            >
              {pestMethods.map((method) => (
                <option key={method}>{method}</option>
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
              {systemsSeed.map((system) => (
                <option key={system.id} value={system.id}>
                  {system.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="label">Notas</label>
          <textarea
            className="textarea"
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Dosis, horas de aplicación, observaciones"
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn" type="submit">
            Guardar control
          </button>
        </div>
        {status && <p className="small">{status}</p>}
      </form>
    </div>
  );
}
