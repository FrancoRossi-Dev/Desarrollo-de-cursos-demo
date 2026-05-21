import { useState } from 'react';
import { getTecnicos } from '../../data/funcionarios';

interface TratBaseRow {
  id: number;
  txId: number;
  objeto: string;
  solicitado: string;
  area: string;
  ingreso: string;
  costo: string;
  necesidad: string;
  proveedor: boolean;
  tecnicoId: number;
  tecnico: string;
}

interface TratImpresionRow {
  id: number;
  txId: number;
  objeto: string;
  solicitado: string;
  area: string;
  ingreso: string;
  costo: string;
  cantidad: number;
  tecnicoId: number;
  tecnico: string;
}

interface TratAlmuerzoRow {
  id: number;
  txId: number;
  objeto: string;
  solicitado: string;
  area: string;
  ingreso: string;
  participantes: number;
  lugar: string;
  necesidad: string;
  tecnicoId: number;
  tecnico: string;
}

interface TratAlojamientoRow {
  id: number;
  txId: number;
  objeto: string;
  solicitado: string;
  area: string;
  fechaIngreso: string;
  fechaEgreso: string;
  costo: string;
  tecnicoId: number;
  tecnico: string;
}

interface Props {
  totalEnTratamiento: number;
  cursosTratamiento: TratBaseRow[];
  materialesTratamiento: TratBaseRow[];
  impresionesTratamiento: TratImpresionRow[];
  almuerzosTratamiento: TratAlmuerzoRow[];
  alojamientosTratamiento: TratAlojamientoRow[];
}

function formatNombre(nombreCompleto: string): string {
  const [apellido, nombre] = nombreCompleto.split(',');
  const firstName = nombre?.trim().split(' ')[0] ?? '';
  const lastInitial = apellido?.charAt(0) ?? '';
  return `${firstName} ${lastInitial}.`;
}

export default function EnTratamiento({
  totalEnTratamiento,
  cursosTratamiento,
  materialesTratamiento,
  impresionesTratamiento,
  almuerzosTratamiento,
  alojamientosTratamiento,
}: Props) {
  const tecnicos = getTecnicos(true);
  const [activeIdx, setActiveIdx] = useState(0);

  const activeTecnicoId = tecnicos[activeIdx]?.id ?? 0;

  function filterRows<T extends { tecnicoId: number }>(rows: T[]): T[] {
    if (activeTecnicoId === 0) return rows;
    return rows.filter((r) => r.tecnicoId === activeTecnicoId);
  }

  const cursos       = filterRows(cursosTratamiento);
  const materiales   = filterRows(materialesTratamiento);
  const impresiones  = filterRows(impresionesTratamiento);
  const almuerzos    = filterRows(almuerzosTratamiento);
  const alojamientos = filterRows(alojamientosTratamiento);

  const isEmpty =
    cursos.length + materiales.length + impresiones.length +
    almuerzos.length + alojamientos.length === 0;

  const filteredCount = activeTecnicoId === 0
    ? totalEnTratamiento
    : new Set(
        [...cursos, ...materiales, ...impresiones, ...almuerzos, ...alojamientos]
          .map((r) => r.txId)
      ).size;

  return (
    <details className="collapsible">
      <summary className="collapsible-header">
        <span className="toggle-icon">▶</span>
        <img src="/src/assets/icons/documentIcon.svg" alt="" className="section-icon" />
        <h2>
          En tratamiento
          <span className="inline-badge badge-blue">{filteredCount}</span>
        </h2>
        <div className="filter-row">
          {tecnicos.map((f, i) => (
            <button
              key={f.id}
              className={`filter-btn${i === activeIdx ? ' filter-btn--active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setActiveIdx(i); }}
            >
              {f.id === 0 ? 'Todos' : formatNombre(f.nombreCompleto)}
            </button>
          ))}
        </div>
      </summary>

      <div className="collapsible-content">
        {isEmpty ? (
          <p className="empty-state">Sin elementos en tratamiento.</p>
        ) : (
          <div className="trat-tables">
            {cursos.length > 0 && (
              <div className="pending-group">
                <h3>Cursos:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Costo total:</th>
                      <th>Fecha de necesidad:</th>
                      <th>P</th>
                      <th>Técnico:</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cursos.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.necesidad}</td>
                        <td>{row.proveedor ? 'Sí' : 'No'}</td>
                        <td>{row.tecnico}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {materiales.length > 0 && (
              <div className="pending-group">
                <h3>Materiales:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Costo total:</th>
                      <th>Fecha de necesidad:</th>
                      <th>P</th>
                      <th>Técnico:</th>
                    </tr>
                  </thead>
                  <tbody>
                    {materiales.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.necesidad}</td>
                        <td>{row.proveedor ? 'Sí' : 'No'}</td>
                        <td>{row.tecnico}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {impresiones.length > 0 && (
              <div className="pending-group">
                <h3>Impresiones:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Costo total:</th>
                      <th>Cantidad:</th>
                      <th>Técnico:</th>
                    </tr>
                  </thead>
                  <tbody>
                    {impresiones.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.cantidad}</td>
                        <td>{row.tecnico}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {almuerzos.length > 0 && (
              <div className="pending-group">
                <h3>Almuerzos:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>Fecha de ingreso:</th>
                      <th>Nro.:</th>
                      <th>Lugar:</th>
                      <th>Fecha de necesidad:</th>
                      <th>Técnico:</th>
                    </tr>
                  </thead>
                  <tbody>
                    {almuerzos.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.ingreso}</td>
                        <td>{row.participantes}</td>
                        <td>{row.lugar}</td>
                        <td>{row.necesidad}</td>
                        <td>{row.tecnico}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {alojamientos.length > 0 && (
              <div className="pending-group">
                <h3>Alojamientos:</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Objeto de compra:</th>
                      <th>Solicitado por:</th>
                      <th>Área solicitante:</th>
                      <th>F. ingreso:</th>
                      <th>F. egreso:</th>
                      <th>Costo total:</th>
                      <th>Técnico:</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alojamientos.map((row) => (
                      <tr key={row.id}>
                        <td>{row.objeto}</td>
                        <td>{row.solicitado}</td>
                        <td>{row.area}</td>
                        <td>{row.fechaIngreso}</td>
                        <td>{row.fechaEgreso}</td>
                        <td>{row.costo}</td>
                        <td>{row.tecnico}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </details>
  );
}
