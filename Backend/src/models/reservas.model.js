const pool = require('../config/db');

const getAll = async () => {
  const [rows] = await pool.query(
    'SELECT id_reserva, id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, estado, notas, fecha_creacion FROM reserva ORDER BY id_reserva DESC'
  );
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query(
    'SELECT id_reserva, id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, estado, notas, fecha_creacion FROM reserva WHERE id_reserva = ?', 
    [id]
  );
  return rows[0];
};

const create = async ({ id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, notas }) => {
  const [result] = await pool.query(
    `INSERT INTO reserva (id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, estado, notas) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, 'pendiente', notas ?? null]
  );
  return { 
    id_reserva: result.insertId, 
    id_usuario, 
    id_cancha, 
    fecha, 
    hora_inicio, 
    hora_fin, 
    precio_total, 
    estado: 'pendiente', 
    notas: notas ?? null 
  };
};

const update = async (id, { id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, estado, notas }) => {
  const [result] = await pool.query(
    `UPDATE reserva
     SET id_usuario    = COALESCE(?, id_usuario),
         id_cancha     = COALESCE(?, id_cancha),
         fecha         = COALESCE(?, fecha),
         hora_inicio   = COALESCE(?, hora_inicio),
         hora_fin      = COALESCE(?, hora_fin),
         precio_total  = COALESCE(?, precio_total),
         estado        = COALESCE(?, estado),
         notas         = COALESCE(?, notas)
     WHERE id_reserva = ?`,
    [id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, estado, notas, id]
  );
  return result.affectedRows; 
};

const remove = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM reserva WHERE id_reserva = ?', 
    [id]
  );
  return result.affectedRows; 
};

module.exports = { getAll, getById, create, update, remove };