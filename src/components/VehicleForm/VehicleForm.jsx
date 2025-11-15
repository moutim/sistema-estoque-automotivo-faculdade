import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { VEHICLE_STATUS, STATUS_LABELS, CAR_COLORS, MANUFACTURING_YEARS } from '../../utils/constants';
import { validateVehicle } from '../../utils/validators';
import { brandService } from '../../services/api';
import './VehicleForm.scss';

const VehicleForm = ({ vehicle, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    modelo: '',
    marcaId: '',
    anoFabricacao: new Date().getFullYear(),
    cor: '',
    preco: '',
    quilometragem: '',
    status: VEHICLE_STATUS.DISPONIVEL
  });

  const [errors, setErrors] = useState({});
  const [brands, setBrands] = useState([]);
  const [loadingBrands, setLoadingBrands] = useState(true);

  useEffect(() => {
    loadBrands();
  }, []);

  useEffect(() => {
    if (vehicle) {
      setFormData({
        modelo: vehicle.modelo || '',
        marcaId: vehicle.marcaId || '',
        anoFabricacao: vehicle.anoFabricacao || new Date().getFullYear(),
        cor: vehicle.cor || '',
        preco: vehicle.preco || '',
        quilometragem: vehicle.quilometragem || '',
        status: vehicle.status || VEHICLE_STATUS.DISPONIVEL
      });
    }
  }, [vehicle]);

  const loadBrands = async () => {
    try {
      setLoadingBrands(true);
      const response = await brandService.getAll();
      setBrands(response.data || []);
    } catch (error) {
      console.error('Erro ao carregar marcas:', error);
      setBrands([]);
    } finally {
      setLoadingBrands(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpar erro do campo quando o usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Preparar dados para validação
    const dataToValidate = {
      ...formData,
      preco: parseFloat(formData.preco),
      quilometragem: parseInt(formData.quilometragem) || 0,
      anoFabricacao: parseInt(formData.anoFabricacao)
    };

    const validation = validateVehicle(dataToValidate);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    onSubmit(dataToValidate);
  };

  return (
    <form className="vehicle-form" onSubmit={handleSubmit}>
      <div className="vehicle-form__grid">
        <div className="vehicle-form__group">
          <label htmlFor="modelo" className="vehicle-form__label">
            Modelo *
          </label>
          <input
            type="text"
            id="modelo"
            name="modelo"
            value={formData.modelo}
            onChange={handleChange}
            className={`vehicle-form__input ${errors.modelo ? 'vehicle-form__input--error' : ''}`}
            placeholder="Ex: Civic, Corolla, Gol..."
          />
          {errors.modelo && (
            <span className="vehicle-form__error">{errors.modelo}</span>
          )}
        </div>

        <div className="vehicle-form__group">
          <label htmlFor="marca" className="vehicle-form__label">
            Marca *
          </label>
          <select
            id="marcaId"
            name="marcaId"
            value={formData.marcaId}
            onChange={handleChange}
            className={`vehicle-form__select ${errors.marcaId ? 'vehicle-form__select--error' : ''}`}
            disabled={loadingBrands}
          >
            <option value="">Selecione uma marca</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.nome}
              </option>
            ))}
          </select>
          {errors.marcaId && (
            <span className="vehicle-form__error">{errors.marcaId}</span>
          )}
        </div>

        <div className="vehicle-form__group">
          <label htmlFor="anoFabricacao" className="vehicle-form__label">
            Ano de Fabricação *
          </label>
          <select
            id="anoFabricacao"
            name="anoFabricacao"
            value={formData.anoFabricacao}
            onChange={handleChange}
            className={`vehicle-form__select ${errors.anoFabricacao ? 'vehicle-form__select--error' : ''}`}
          >
            {MANUFACTURING_YEARS.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          {errors.anoFabricacao && (
            <span className="vehicle-form__error">{errors.anoFabricacao}</span>
          )}
        </div>

        <div className="vehicle-form__group">
          <label htmlFor="cor" className="vehicle-form__label">
            Cor *
          </label>
          <select
            id="cor"
            name="cor"
            value={formData.cor}
            onChange={handleChange}
            className={`vehicle-form__select ${errors.cor ? 'vehicle-form__select--error' : ''}`}
          >
            <option value="">Selecione uma cor</option>
            {CAR_COLORS.map(color => (
              <option key={color} value={color}>{color}</option>
            ))}
          </select>
          {errors.cor && (
            <span className="vehicle-form__error">{errors.cor}</span>
          )}
        </div>

        <div className="vehicle-form__group">
          <label htmlFor="preco" className="vehicle-form__label">
            Preço (R$) *
          </label>
          <input
            type="number"
            id="preco"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            className={`vehicle-form__input ${errors.preco ? 'vehicle-form__input--error' : ''}`}
            placeholder="0,00"
            min="0"
            step="0.01"
          />
          {errors.preco && (
            <span className="vehicle-form__error">{errors.preco}</span>
          )}
        </div>

        <div className="vehicle-form__group">
          <label htmlFor="quilometragem" className="vehicle-form__label">
            Quilometragem (km)
          </label>
          <input
            type="number"
            id="quilometragem"
            name="quilometragem"
            value={formData.quilometragem}
            onChange={handleChange}
            className={`vehicle-form__input ${errors.quilometragem ? 'vehicle-form__input--error' : ''}`}
            placeholder="0"
            min="0"
          />
          {errors.quilometragem && (
            <span className="vehicle-form__error">{errors.quilometragem}</span>
          )}
        </div>

        <div className="vehicle-form__group vehicle-form__group--full">
          <label htmlFor="status" className="vehicle-form__label">
            Status *
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`vehicle-form__select ${errors.status ? 'vehicle-form__select--error' : ''}`}
          >
            {Object.values(VEHICLE_STATUS).map(status => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
          {errors.status && (
            <span className="vehicle-form__error">{errors.status}</span>
          )}
        </div>
      </div>

      <div className="vehicle-form__actions">
        <button
          type="button"
          onClick={onCancel}
          className="vehicle-form__button vehicle-form__button--secondary"
          disabled={isLoading}
        >
          <X size={18} />
          Cancelar
        </button>
        <button
          type="submit"
          className="vehicle-form__button vehicle-form__button--primary"
          disabled={isLoading}
        >
          <Save size={18} />
          {isLoading ? 'Salvando...' : (vehicle ? 'Atualizar' : 'Salvar')}
        </button>
      </div>
    </form>
  );
};

export default VehicleForm;