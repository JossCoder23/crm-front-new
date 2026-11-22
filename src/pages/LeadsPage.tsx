import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { leadsService } from '../services/leads.service';
import type { Lead } from '../types/crm.types';
import '../styles/leads.css';

function formatearFechaHora(fechaIso?: string) {
  if (!fechaIso) return '-';
  const fecha = new Date(fechaIso);
  if (isNaN(fecha.getTime())) return '-';

  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'America/Lima',
  }).format(fecha);
}

export function LeadsPage() {
  const { user, logout } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const data = await leadsService.getAll();
      setLeads(data);
    } catch (error) {
      console.error('Error cargando leads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = leads.filter((lead) => {
    const term = search.toLowerCase();
    const nombre = `${lead.primer_nombre} ${lead.apellido_paterno || ''}`.toLowerCase();
    const celular = lead.contacto_rel?.celular_1 || '';
    const correo = (lead.contacto_rel?.correo_1 || '').toLowerCase();
    const campana = (lead.marketing_rel?.utm_campaign || '').toLowerCase();

    return (
      nombre.includes(term) ||
      celular.includes(term) ||
      correo.includes(term) ||
      campana.includes(term)
    );
  });

  // Obtiene el número correlativo (1, 2, 3...) respetando el orden cronológico
  const getNumeroCorrelativo = (leadId: number) => {
    const indexOriginal = leads.findIndex((item) => item.id === leadId);
    return indexOriginal === -1 ? leadId : leads.length - indexOriginal;
  };

  return (
    <div className="crm-layout">
      {/* Topbar */}
      <header className="crm-topbar">
        <div className="topbar-brand">
          <span className="brand-dot" />
          <h2>CRM Blue</h2>
        </div>
        <div className="topbar-actions">
          {user && <span className="user-badge">{user.nombres}</span>}
          <button onClick={logout} className="btn-outline">
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="crm-main">
        {/* KPIs */}
        <section className="kpi-row">
          <div className="kpi-card">
            <span className="kpi-label">Total Leads</span>
            <strong className="kpi-value">{leads.length}</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Filtrados</span>
            <strong className="kpi-value">{filteredLeads.length}</strong>
          </div>
        </section>

        {/* Barra de búsqueda y recarga */}
        <section className="toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por nombre, WhatsApp, correo o campaña..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={fetchLeads} className="btn-secondary">
            Actualizar
          </button>
        </section>

        {/* Tabla de Leads */}
        <section className="table-container">
          {loading ? (
            <div className="empty-state">Cargando leads...</div>
          ) : filteredLeads.length === 0 ? (
            <div className="empty-state">No hay leads registrados con ese criterio.</div>
          ) : (
            <table className="leads-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Fecha / Hora</th>
                  <th>Apoderado / Lead</th>
                  <th>WhatsApp</th>
                  <th>Correo</th>
                  <th>Edad Niño/a</th>
                  <th>Campaña / Fuente</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => {
                  const celular = lead.contacto_rel?.celular_1;
                  const edadNino =
                    lead.datos_adicionales?.edad_nino ||
                    lead.companions?.[0]?.datos_adicionales?.edad ||
                    lead.edad ||
                    '-';

                  return (
                    <tr key={lead.id} onClick={() => setSelectedLead(lead)}>
                      <td>#{getNumeroCorrelativo(lead.id)}</td>
                      <td>{formatearFechaHora(lead.createdAt)}</td>
                      <td className="font-medium">
                        {lead.primer_nombre} {lead.apellido_paterno || ''}
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        {celular ? (
                          <a
                            href={`https://wa.me/51${celular}`}
                            target="_blank"
                            rel="noreferrer"
                            className="wa-link"
                          >
                            {celular}
                          </a>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td>{lead.contacto_rel?.correo_1 || '-'}</td>
                      <td>{edadNino}</td>
                      <td>
                        <span className="tag-utm">
                          {lead.marketing_rel?.utm_campaign ||
                            lead.marketing_rel?.fuente ||
                            'Directo'}
                        </span>
                      </td>
                      <td className="actions-cell" onClick={(e) => e.stopPropagation()}>
                        <button
                          className="btn-detail"
                          onClick={() => setSelectedLead(lead)}
                        >
                          Ver
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
      </main>

      {/* Drawer lateral de detalle */}
      {selectedLead && (
        <div className="drawer-overlay" onClick={() => setSelectedLead(null)}>
          <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>
                Lead #{getNumeroCorrelativo(selectedLead.id)} — {selectedLead.primer_nombre}
              </h3>
              <button className="btn-close" onClick={() => setSelectedLead(null)}>
                ✕
              </button>
            </div>

            <div className="drawer-body">
              <div className="detail-block">
                <h4>Registro</h4>
                <p>
                  <strong>Fecha y hora:</strong> {formatearFechaHora(selectedLead.createdAt)}
                </p>
              </div>

              <div className="detail-block">
                <h4>Contacto</h4>
                <p>
                  <strong>WhatsApp:</strong> {selectedLead.contacto_rel?.celular_1 || '-'}
                </p>
                <p>
                  <strong>Correo:</strong> {selectedLead.contacto_rel?.correo_1 || '-'}
                </p>
              </div>

              <div className="detail-block">
                <h4>Trazabilidad Marketing (UTMs)</h4>
                <p>
                  <strong>Origen:</strong> {selectedLead.marketing_rel?.campaign_origin || '-'}
                </p>
                <p>
                  <strong>Fuente / Medium:</strong>{' '}
                  {selectedLead.marketing_rel?.utm_source || '-'} /{' '}
                  {selectedLead.marketing_rel?.utm_medium || '-'}
                </p>
                <p>
                  <strong>Campaña:</strong> {selectedLead.marketing_rel?.utm_campaign || '-'}
                </p>
                <p>
                  <strong>Referencia:</strong> {selectedLead.marketing_rel?.url_referencia || '-'}
                </p>
              </div>

              <div className="detail-block">
                <h4>Datos Adicionales (JSON)</h4>
                <pre className="json-box">
                  {JSON.stringify(selectedLead.datos_adicionales || {}, null, 2)}
                </pre>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}