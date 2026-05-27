const ReservaModel = require('../models/reservas.model');

const getAll = async (req, res) => {
  try {
    const data = await ReservaModel.getAll();
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await ReservaModel.getById(req.params.id);
    if (!data) return res.status(404).json({ ok: false, msg: 'Reserva no encontrada' });
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, notas } = req.body;
    
    // Validamos los campos obligatorios para agendar una cancha
    if (!id_usuario || !id_cancha || !fecha || !hora_inicio || !hora_fin || !precio_total) {
      return res.status(400).json({ 
        ok: false, 
        msg: 'id_usuario, id_cancha, fecha, hora_inicio, hora_fin y precio_total son requeridos' 
      });
    }

    const data = await ReservaModel.create({ 
      id_usuario, 
      id_cancha, 
      fecha, 
      hora_inicio, 
      hora_fin, 
      precio_total, 
      notas 
    });

    res.status(201).json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const update = async (req, res) => {
  try {
    const { id_usuario, id_cancha, fecha, hora_inicio, hora_fin, precio_total, estado, notas } = req.body;

    const affected = await ReservaModel.update(req.params.id, { 
      id_usuario, 
      id_cancha, 
      fecha, 
      hora_inicio, 
      hora_fin, 
      precio_total, 
      estado, 
      notas 
    });

    if (affected === 0) return res.status(404).json({ ok: false, msg: 'Reserva no encontrada' });

    const data = await ReservaModel.getById(req.params.id);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const affected = await ReservaModel.remove(req.params.id);

    if (affected === 0) {
      return res.status(404).json({ ok: false, msg: 'Reserva no encontrada' });
    }

    return res.json({ ok: true, msg: 'Reserva eliminada con éxito' });
  } catch (err) {
    return res.status(500).json({ ok: false, msg: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };