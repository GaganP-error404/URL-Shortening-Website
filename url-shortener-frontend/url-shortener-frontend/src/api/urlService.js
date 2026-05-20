import apiClient from './apiClient';

export const urlService = {
  create: (payload) => apiClient.post('/urls', payload),
  list: () => apiClient.get('/urls'),
  remove: (id) => apiClient.delete(`/urls/${id}`)
};
