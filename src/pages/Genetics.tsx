import { FormEvent, useState } from 'react';
import { geneticTypes } from '../services/data';
import { addGenetic, fetchGenetics } from '../services/firestore';
import { useAsync } from '../hooks/useAsync';

const initialState = {
  name: '',
  type: geneticTypes[0],
  breeder: '',
  traits: '',
  references: '',
};

export default function Genetics() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<string | null>(null);
  const { data: genetics, loading, error } = useAsync(() => fetchGenetics().catch(() => []), []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await addGenetic(form);
      setStatus('Genética registrada');
      setForm(initialState);
    } catch (err) {
      console.error(err);
      setStatus('No se pudo guardar. Revisá las variables de entorno.');
    }
  };

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="small">Banco genético</p>
          <h2>Alta de genéticas</h2>
        </div>
      </div>

      <form className="card" onSubmit={onSubmit}>
        <div className="form-grid">
          <div>
            <label className="label">Nombre</label>
            <input
              required
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Tipo</label>
            <select
              className="select"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as (typeof geneticTypes)[number] })}
            >
              {geneticTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Criador</label>
            <input
              required
              className="input"
              value={form.breeder}
              onChange={(e) => setForm({ ...form, breeder: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Características</label>
            <input
              required
              className="input"
              placeholder="Interior / exterior, tiempos, terpenos"
              value={form.traits}
              onChange={(e) => setForm({ ...form, traits: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Referencias (ID plantas)</label>
            <input
              className="input"
              value={form.references}
              onChange={(e) => setForm({ ...form, references: e.target.value })}
            />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn" type="submit">
            Guardar genética
          </button>
        </div>
        {status && <p className="small">{status}</p>}
      </form>

      <section className="card" style={{ marginTop: '1.5rem' }}>
        <div className="page-title" style={{ marginBottom: '0.75rem' }}>
          <div>
            <p className="small">Listado</p>
            <h3>Genéticas registradas</h3>
          </div>
          {loading && <span className="badge">Cargando...</span>}
          {error && <span className="badge">Conectá Firebase para ver datos</span>}
        </div>
        {!genetics?.length && <p className="empty">Aún no hay registros.</p>}
        {!!genetics?.length && (
          <table className="table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Criador</th>
                <th>Características</th>
                <th>Referencias</th>
              </tr>
            </thead>
            <tbody>
              {genetics.map((genetic) => (
                <tr key={genetic.id}>
                  <td>{genetic.name}</td>
                  <td>{genetic.type}</td>
                  <td>{genetic.breeder}</td>
                  <td>{genetic.traits}</td>
                  <td>{genetic.references || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
