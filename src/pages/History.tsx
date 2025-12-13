import { useEffect, useState } from 'react';
import { geneticTypes, pestTypes } from '../services/data';
import { fetchHistory } from '../services/firestore';
import { GeneticDoc, PestDoc } from '../types';

export default function History() {
  const [pests, setPests] = useState<PestDoc[]>([]);
  const [genetics, setGenetics] = useState<GeneticDoc[]>([]);
  const [filters, setFilters] = useState({ startDate: '', endDate: '', type: '' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory(filters)
      .then((data) => {
        setPests(data.pests);
        setGenetics(data.genetics);
      })
      .catch(() => setError('No pudimos consultar Firestore con las credenciales actuales.'));
  }, [filters]);

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="small">Histórico</p>
          <h2>Plagas y genéticas</h2>
        </div>
      </div>

      <div className="card history-filters">
        <div>
          <label className="label">Desde</label>
          <input
            type="date"
            className="input"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Hasta</label>
          <input
            type="date"
            className="input"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Tipo / categoría</label>
          <select
            className="select"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">Todos</option>
            {pestTypes.concat(geneticTypes as unknown as string[]).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error && <p className="small">{error}</p>}

      <div className="card-grid">
        <div className="card">
          <div className="page-title" style={{ marginBottom: '0.5rem' }}>
            <h3>Control de plagas</h3>
            <span className="badge">{pests.length}</span>
          </div>
          {!pests.length && <p className="empty">Sin registros.</p>}
          {!!pests.length && (
            <table className="table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Plaga</th>
                  <th>Método</th>
                  <th>Sistema</th>
                  <th>Notas</th>
                </tr>
              </thead>
              <tbody>
                {pests.map((pest) => (
                  <tr key={pest.id}>
                    <td>{pest.date}</td>
                    <td>{pest.pest}</td>
                    <td>{pest.method}</td>
                    <td>{pest.systemId}</td>
                    <td>{pest.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <div className="page-title" style={{ marginBottom: '0.5rem' }}>
            <h3>Genéticas</h3>
            <span className="badge">{genetics.length}</span>
          </div>
          {!genetics.length && <p className="empty">Sin registros.</p>}
          {!!genetics.length && (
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
        </div>
      </div>
    </div>
  );
}
