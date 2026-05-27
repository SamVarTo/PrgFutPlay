import api from '../api/axiosConfig';

export const getReservas = async () => {
  const res = await api.get('/reservas');
  return res.data.data;
};

export const getReservaById = async (id) => {
  const res = await api.get(`/reservas/${id}`);
  return res.data.data;
};

export const createReserva = async (reserva) => {
  const res = await api.post('/reservas/crear', reserva);
  return res.data.data;
};

export const updateReserva = async (id, reserva) => {
  const res = await api.put(`/reservas/${id}`, reserva);
  return res.data.data;
};

export const deleteReserva = async (id) => {
  const res = await api.delete(`/reservas/${id}`);
  return res.data.data;
};