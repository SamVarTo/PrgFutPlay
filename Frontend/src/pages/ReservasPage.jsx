import { useState, useEffect, useCallback } from 'react';
import {
  getReservas,
  createReserva,
  updateReserva,
  deleteReserva,
} from '../services/reservas.service';

import ReservaList from '../components/Reservas/ReservaList';
import ReservaForm from '../components/Reservas/ReservaForm';

export default function ReservasPage() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingReserva, setEditingReserva] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchReservas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getReservas();
      setReservas(data);
    } catch (err) {
      setError('Error al cargar las reservas de la base de datos.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReservas();
  }, [fetchReservas]);

  const handleSave = async (formData) => {
    try {
      if (editingReserva) {
        // Usamos id_reserva que es el identificador de tu tabla
        await updateReserva(editingReserva.id_reserva, formData);
      } else {
        await createReserva(formData);
      }
      setEditingReserva(null);
      setShowForm(false);
      fetchReservas();
    } catch (err) {
      alert('Error al guardar la reserva. Revisa los datos.');
      console.error(err);
    }
  };

  const handleEdit = (reserva) => {
    setEditingReserva(reserva);
    setShowForm(true);
  };

  const handleDelete = async (id_reserva) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta reserva?')) {
      try {
        await deleteReserva(id_reserva);
        fetchReservas(); 
      } catch (err) {
        alert('No se pudo eliminar la reserva.');
        console.error(err);
      }
    }
  };

  const handleCancel = () => {
    setEditingReserva(null);
    setShowForm(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Gestión de Reservas</h2>
        {!showForm && (
          <button style={styles.btnNew} onClick={() => setShowForm(true)}>
            + Nueva Reserva
          </button>
        )}
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {showForm ? (
        <ReservaForm
          reserva={editingReserva}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : loading ? (
        <p style={{ textAlign: 'center' }}>Cargando reservas...</p>
      ) : (
        <ReservaList
          reservas={reservas}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '24px 16px',
    textAlign: 'center',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  btnNew: {
    padding: '8px 16px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  error: {
    color: '#ff4d4f',
    background: '#ff4d4f11',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '16px',
  },
};