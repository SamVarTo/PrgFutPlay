import ReservaItem from './ReservaItem'; 

export default function ReservaList({ reservas, onEdit, onDelete }) {
  if (!reservas.length) {
    return <p style={{ textAlign: 'center', padding: '24px' }}>No hay reservas registradas en este momento.</p>;
  }

  return (
    <div style={styles.list}>
      {reservas.map((r) => (
        <ReservaItem 
          key={r.id_reserva} 
          reserva={r} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}

const styles = {
  list: {
    border: '1px solid var(--border)',
    borderRadius: '8px',
    overflow: 'hidden',
    background: 'var(--code-bg)', // Opcional, para mantener la coherencia visual
  },
};