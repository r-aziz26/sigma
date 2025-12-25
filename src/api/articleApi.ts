const API_URL = import.meta.env.VITE_API_URL;
const TOKEN = import.meta.env.VITE_API_TOKEN;

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${TOKEN}`
};

export const articleApi = {
  // Ambil semua artikel
  getAll: () => fetch(`${API_URL}/api/articles`, { headers }).then(res => res.json()),

  // Ambil detail satu artikel
  getOne: (id: string) => fetch(`${API_URL}/api/articles/${id}`, { headers }).then(res => res.json()),

  // Simpan artikel baru
  create: (data: any) => fetch(`${API_URL}/api/articles`, {
    method: 'POST',
    headers,
    body: JSON.stringify(data)
  }).then(res => res.json()),

  // Hapus artikel
  delete: (id: string) => fetch(`${API_URL}/api/articles/${id}`, {
    method: 'DELETE',
    headers
  }).then(res => res.json()),
};