export default function ReservaItem({ reserva, onEdit, onDelete }) {
  // Cortamos la fecha por si viene en formato completo TIMESTAMP de la base de datos
  const fechaFormateada = reserva.fecha ? reserva.fecha.substring(0, 10) : 'N/A';

  // Configuración de estilos dinámicos para el badge de estado
  const esConfirmada = reserva.estado === 'confirmada';
  const statusBadgeStyle = {
    ...styles.estadoBadge,
    background: esConfirmada ? '#e6f7ff' : '#fff7e6',
    color: esConfirmada ? '#1890ff' : '#fa8c16',
    border: esConfirmada ? '1px solid #91d5ff' : '1px solid #ffd591',
  };

  return (
    <div style={styles.item}>
      <div style={styles.info}>
        <h3 style={styles.reservaTitle}>
          Cancha #{reserva.id_cancha} — <span style={statusBadgeStyle}>{reserva.estado}</span>
        </h3>
        <p style={styles.precio}>${parseFloat(reserva.precio_total).toFixed(2)}</p>
        <p style={styles.detalles}>
          <strong>Fecha:</strong> {fechaFormateada} | <strong>Horario:</strong> {reserva.hora_inicio} a {reserva.hora_fin}
        </p>
        {reserva.notas && (
          <p style={styles.notas}>
            <em>Nota: {reserva.notas}</em>
          </p>
        )}
        <p style={styles.usuarioRef}>ID Usuario: {reserva.id_usuario}</p>
      </div>
      <div style={styles.actions}>
        <button style={styles.btnEdit} onClick={() => onEdit(reserva)}>
          Editar
        </button>
        <button style={styles.btnDelete} onClick={() => onDelete(reserva.id_reserva)}>
          Eliminar
        </button>
      </div>
    </div>
  );
}

const styles = {
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 16px',
    borderBottom: '1px solid var(--border)',
  },
  info: { textAlign: 'left' },
  reservaTitle: { margin: '0 0 6px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '10px' },
  precio: { margin: '0 0 4px', color: 'var(--accent)', fontWeight: 'bold', fontSize: '15px' },
  detalles: { margin: '0 0 4px', fontSize: '13px', color: 'var(--text)' },
  notas: { margin: '0 0 4px', fontSize: '12px', color: '#666', fontStyle: 'italic' },
  usuarioRef: { margin: 0, fontSize: '11px', color: '#888' },
  estadoBadge: { 
    textTransform: 'capitalize', 
    fontWeight: '600', 
    fontSize: '11px', 
    padding: '2px 8px', 
    borderRadius: '4px' 
  },
  actions: { display: 'flex', gap: '8px' },
  btnEdit: {
    padding: '6px 12px',
    background: 'var(--accent-bg)',
    color: 'var(--accent)',
    border: '1px solid var(--accent-border)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  btnDelete: {
    padding: '6px 12px',
    background: '#ff4d4f22',
    color: '#ff4d4f',
    border: '1px solid #ff4d4f66',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};