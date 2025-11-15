import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erro na API:', error);
    return Promise.reject(error);
  }
);

// Dados mock para demonstração
const mockVehicles = [
  {
    id: 1,
    modelo: 'Civic',
    marcaId: 1,
    marca: 'Honda', // Para exibição na tabela
    anoFabricacao: 2022,
    cor: 'Branco',
    preco: 85000,
    quilometragem: 15000,
    status: 'DISPONIVEL'
  },
  {
    id: 2,
    modelo: 'Corolla',
    marcaId: 2,
    marca: 'Toyota', // Para exibição na tabela
    anoFabricacao: 2021,
    cor: 'Prata',
    preco: 78000,
    quilometragem: 25000,
    status: 'VENDIDO'
  }
];

const mockBrands = [
  { id: 1, nome: 'Honda' },
  { id: 2, nome: 'Toyota' },
  { id: 3, nome: 'Volkswagen' },
  { id: 4, nome: 'Ford' },
  { id: 5, nome: 'Chevrolet' }
];

export const vehicleService = {
  getAll: async () => {
    try {
      return await api.get('/veiculos');
    } catch (error) {
      
      throw error;
    }
  },
  
  getById: async (id) => {
    try {
      return await api.get(`/veiculos/${id}`);
    } catch (error) {
      throw error;
    }
  },
  
  create: async (vehicle) => {
    try {
      return await api.post('/veiculos', vehicle);
    } catch (error) {
      throw error;
    }
  },
  
  update: async (id, vehicle) => {
    try {
      return await api.put(`/veiculos/${id}`, vehicle);
    } catch (error) {
      throw error;
    }
  },
  
  delete: async (id) => {
    try {
      return await api.delete(`/veiculos/${id}`);
    } catch (error) {
      throw error;
    }
  },
};

export const brandService = {
  getAll: async () => {
    try {
      return await api.get('/marcas');
    } catch (error) {
      throw error;
    }
  },
  
  create: async (brand) => {
    try {
      return await api.post('/marcas', brand);
    } catch (error) {
      throw error;
    }
  },
  
  // Deletar marca
  delete: async (id) => {
    try {
      return await api.delete(`/marcas/${id}`);
    } catch (error) {
      throw error;
    }
  },
};

export default api;