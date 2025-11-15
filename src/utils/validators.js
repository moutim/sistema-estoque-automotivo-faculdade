import { VALIDATION_MESSAGES } from './constants';

export const validateVehicle = (vehicle) => {
  const errors = {};

  // Validar modelo
  if (!vehicle.modelo || vehicle.modelo.trim().length === 0) {
    errors.modelo = VALIDATION_MESSAGES.required;
  } else if (vehicle.modelo.trim().length < 2) {
    errors.modelo = VALIDATION_MESSAGES.minLength.replace('{min}', '2');
  }

  // Validar ano de fabricação
  if (!vehicle.anoFabricacao) {
    errors.anoFabricacao = VALIDATION_MESSAGES.required;
  } else {
    const currentYear = new Date().getFullYear();
    if (vehicle.anoFabricacao < 1900 || vehicle.anoFabricacao > currentYear + 1) {
      errors.anoFabricacao = VALIDATION_MESSAGES.year;
    }
  }

  // Validar cor
  if (!vehicle.cor || vehicle.cor.trim().length === 0) {
    errors.cor = VALIDATION_MESSAGES.required;
  }

  // Validar preço
  if (!vehicle.preco) {
    errors.preco = VALIDATION_MESSAGES.required;
  } else if (vehicle.preco <= 0) {
    errors.preco = VALIDATION_MESSAGES.positive;
  }

  // Validar marca
  if (!vehicle.marcaId) {
    errors.marcaId = VALIDATION_MESSAGES.required;
  }

  // Validar quilometragem
  if (vehicle.quilometragem < 0) {
    errors.quilometragem = VALIDATION_MESSAGES.positive;
  }

  // Validar status
  if (!vehicle.status) {
    errors.status = VALIDATION_MESSAGES.required;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateBrand = (brand) => {
  const errors = {};

  if (!brand.nome || brand.nome.trim().length === 0) {
    errors.nome = VALIDATION_MESSAGES.required;
  } else if (brand.nome.trim().length < 2) {
    errors.nome = VALIDATION_MESSAGES.minLength.replace('{min}', '2');
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};