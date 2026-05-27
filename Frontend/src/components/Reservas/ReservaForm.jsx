import { useState, useEffect } from 'react';

export default function ReservaForm({ reserva, onSave, onCancel }) {
  const [form, setForm] = useState({
    id_usuario: '',
    id_cancha: '',
    fecha: '',
    hora_inicio: '',
    hora_fin: '',
    precio_total: '',
    estado: 'pendiente',
    notas: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (reserva) {
      setForm({
        id_usuario: reserva.id_usuario || '',
        id_cancha: reserva.id_cancha || '',
        // Cortamos la fecha a YYYY-MM-DD por si viene con formato ISO completo de la BD
        fecha: reserva.fecha ? reserva.fecha.substring(0, 10) : '',
        hora_inicio: reserva.hora_inicio || '',
        hora_fin: reserva.hora_fin || '',
        precio_total: reserva.precio_total || '',
        estado: reserva.estado || 'pendiente',
        notas: reserva.notas || ''
      });
    } else {
      setForm({
        id_usuario: '',
        id_cancha: '',
        fecha: '',
        hora_inicio: '',
        hora_fin: '',
        precio_total: '',
        estado: 'pendiente',
        notas: ''
      });
    }
    setError('');
  }, [reserva]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validamos los campos requeridos por el modelo y controlador
    if (
      !form.id_usuario || 
      !form.id_cancha || 
      !form.fecha || 
      !form.hora_inicio || 
      !form.hora_fin || 
      !form.precio_total
    ) {
      setError('Todos los campos excepto las notas son obligatorios');
      return;
    }

    const payload = {
      id_usuario: parseInt(form.id_usuario, 10),
      id_cancha: parseInt(form.id_cancha, 10),
      fecha: form.fecha,
      hora_inicio: form.hora_inicio,
      hora_fin: form.hora_fin,
      precio_total: parseFloat(form.precio_total),
      estado: form.estado,
      notas: form.notas.trim() || null // Si está vacío lo mandamos como null
    };

    onSave(payload);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={styles.title}>{reserva ? 'Editar Reserva' : 'Nueva Reserva'}</h3>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.field}>
        <label style={styles.label}>ID Usuario</label>
        <input
          style={styles.input}
          name="id_usuario"
          type="number"
          value={form.id_usuario}
          onChange={handleChange}
          placeholder="Ej: 1"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>ID Cancha</label>
        <input
          style={styles.input}
          name="id_cancha"
          type="number"
          value={form.id_cancha}
          onChange={handleChange}
          placeholder="Ej: 3"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Fecha</label>
        <input
          style={styles.input}
          name="fecha"
          type="date"
          value={form.fecha}
          onChange={handleChange}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Hora de Inicio</label>
        <input
          style={styles.input}
          name="hora_inicio"
          type="time"
          step="1" // Permite ingresar segundos si es necesario (hh:mm:ss)
          value={form.hora_inicio}
          onChange={handleChange}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Hora de Fin</label>
        <input
          style={styles.input}
          name="hora_fin"
          type="time"
          step="1"
          value={form.hora_fin}
          onChange={handleChange}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Precio Total</label>
        <input
          style={styles.input}
          name="precio_total"
          type="number"
          step="0.01"
          value={form.precio_total}
          onChange={handleChange}
          placeholder="0.00"
        />
      </div>

      {reserva && (
        <div style={styles.field}>
          <label style={styles.label}>Estado</label>
          <select style={styles.select} name="estado" value={form.estado} onChange={handleChange}>
            <option value="pendiente">Pendiente</option>
            <option value="confirmada">Confirmada</option>
          </select>
        </div>
      )}

      <div style={styles.field}>
        <label style={styles.label}>Notas</label>
        <textarea
          style={{ ...styles.input, minHeight: '60px', resize: 'vertical' }}
          name="notas"
          value={form.notas}
          onChange={handleChange}
          placeholder="Notas u observaciones adicionales..."
        />
      </div>

      <div style={styles.buttons}>
        <button type="submit" style={styles.btnSave}>
          {reserva ? 'Actualizar' : 'Crear Reserva'}
        </button>
        <button type="button" style={styles.btnCancel} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: '400px',
    margin: '0 auto 24px',
    padding: '20px',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    background: 'var(--code-bg)',
  },
  title: { margin: '0 0 16px', fontSize: '18px' },
  error: { color: '#ff4d4f', fontSize: '14px', marginBottom: '12px' },
  field: { marginBottom: '12px', textAlign: 'left' },
  label: { display: 'block', fontSize: '14px', marginBottom: '4px', fontWeight: 'bold' },
  input: {
    width: '100%',
    padding: '8px 10px',
    fontSize: '14px',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    background: 'var(--bg)',
    color: 'var(--text)',
    boxSizing: 'border-box',
    fontFamily: 'inherit'
  },
  select: {
    width: '100%',
    padding: '8px 10px',
    fontSize: '14px',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    background: 'var(--bg)',
    color: 'var(--text)',
    boxSizing: 'border-box',
    cursor: 'pointer'
  },
  buttons: { display: 'flex', gap: '8px', marginTop: '16px' },
  btnSave: {
    flex: 1,
    padding: '8px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  btnCancel: {
    flex: 1,
    padding: '8px',
    background: 'transparent',
    color: 'var(--text)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};