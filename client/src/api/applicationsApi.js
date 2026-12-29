import axios from 'axios';

const applicationsApi = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api/applications',
});

export async function getStats() {
  const response = await applicationsApi.get('/stats');
  return response.data;
}

export async function getApplications(params = {}) {
  const response = await applicationsApi.get('/', { params });
  return response.data;
}

export async function createApplication(data) {
  const response = await applicationsApi.post('/', data);
  return response.data;
}

export async function updateApplication(id, data) {
  const response = await applicationsApi.put(`/${id}`, data);
  return response.data;
}

export async function deleteApplication(id) {
  const response = await applicationsApi.delete(`/${id}`);
  return response.data;
}
