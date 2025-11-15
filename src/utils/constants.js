// Status dos veículos
export const VEHICLE_STATUS = {
  DISPONIVEL: 'DISPONIVEL',
  VENDIDO: 'VENDIDO'
};

// Labels para status
export const STATUS_LABELS = {
  [VEHICLE_STATUS.DISPONIVEL]: 'Disponível',
  [VEHICLE_STATUS.VENDIDO]: 'Vendido'
};

// Cores dos anos para seleção
export const CAR_COLORS = [
  'Branco',
  'Preto',
  'Prata',
  'Vermelho',
  'Azul',
  'Cinza',
  'Verde',
  'Amarelo',
  'Bege',
  'Marrom'
];

// Gerar anos de fabricação (últimos 30 anos)
export const MANUFACTURING_YEARS = Array.from(
  { length: 30 }, 
  (_, i) => new Date().getFullYear() - i
);

// Validações
export const VALIDATION_MESSAGES = {
  required: 'Este campo é obrigatório',
  minLength: 'Deve ter pelo menos {min} caracteres',
  maxLength: 'Deve ter no máximo {max} caracteres',
  number: 'Deve ser um número válido',
  positive: 'Deve ser um número positivo',
  year: 'Deve ser um ano válido',
  price: 'Deve ser um preço válido'
};