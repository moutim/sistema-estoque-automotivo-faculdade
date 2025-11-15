import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Building } from 'lucide-react';
import { brandService } from '../../services/api';
import { validateBrand } from '../../utils/validators';
import Modal from '../Modal/Modal';
import './BrandManager.scss';

const BrandManager = () => {
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBrandName, setNewBrandName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      setIsLoading(true);
      const response = await brandService.getAll();
      setBrands(response.data || []);
    } catch (error) {
      console.error('Erro ao carregar marcas:', error);
      setMessage('Erro ao carregar marcas. Tente novamente.');
      setBrands([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const brand = { nome: newBrandName.trim() };
    const validation = validateBrand(brand);
    
    if (!validation.isValid) {
      setError(validation.errors.nome || 'Erro de validação');
      return;
    }

    try {
      setIsSubmitting(true);
      await brandService.create(brand);
      setMessage('Marca criada com sucesso!');
      setNewBrandName('');
      setError('');
      setIsModalOpen(false);
      loadBrands();
    } catch (error) {
      console.error('Erro ao criar marca:', error);
      setError('Erro ao criar marca. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (brand) => {
    if (!window.confirm(`Tem certeza que deseja excluir a marca "${brand.nome}"?`)) {
      return;
    }

    try {
      await brandService.delete(brand.id);
      setMessage('Marca excluída com sucesso!');
      loadBrands();
    } catch (error) {
      console.error('Erro ao excluir marca:', error);
      setMessage('Erro ao excluir marca. Tente novamente.');
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
    setNewBrandName('');
    setError('');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setNewBrandName('');
    setError('');
  };

  return (
    <div className="brand-manager">
      <div className="brand-manager__header">
        <div className="brand-manager__title-section">
          <Building className="brand-manager__icon" size={24} />
          <h1 className="brand-manager__title">Gerenciar Marcas</h1>
        </div>
        <button
          onClick={openModal}
          className="brand-manager__add-button"
        >
          <Plus size={18} />
          Nova Marca
        </button>
      </div>

      {message && (
        <div className="brand-manager__message">
          {message}
        </div>
      )}

      {isLoading ? (
        <div className="brand-manager__loading">
          <div className="brand-manager__loading-spinner"></div>
          <p>Carregando marcas...</p>
        </div>
      ) : brands.length === 0 ? (
        <div className="brand-manager__empty">
          <Building size={48} />
          <h3>Nenhuma marca cadastrada</h3>
          <p>Comece adicionando sua primeira marca de veículo.</p>
          <button
            onClick={openModal}
            className="brand-manager__empty-button"
          >
            <Plus size={18} />
            Adicionar Primeira Marca
          </button>
        </div>
      ) : (
        <div className="brand-manager__grid">
          {brands.map((brand, index) => (
            <div key={`${brand.nome}-${index}`} className="brand-manager__card">
              <div className="brand-manager__card-content">
                <Building className="brand-manager__card-icon" size={20} />
                <span className="brand-manager__card-name">{brand.nome}</span>
              </div>
              <button
                onClick={() => handleDelete(brand)}
                className="brand-manager__delete-button"
                title="Excluir marca"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Nova Marca"
        size="small"
      >
        <form onSubmit={handleSubmit} className="brand-manager__form">
          <div className="brand-manager__form-group">
            <label htmlFor="brandName" className="brand-manager__label">
              Nome da Marca *
            </label>
            <input
              type="text"
              id="brandName"
              value={newBrandName}
              onChange={(e) => {
                setNewBrandName(e.target.value);
                if (error) setError('');
              }}
              className={`brand-manager__input ${error ? 'brand-manager__input--error' : ''}`}
              placeholder="Ex: Toyota, Honda, Volkswagen..."
              disabled={isSubmitting}
            />
            {error && (
              <span className="brand-manager__error">{error}</span>
            )}
          </div>

          <div className="brand-manager__form-actions">
            <button
              type="button"
              onClick={closeModal}
              className="brand-manager__button brand-manager__button--secondary"
              disabled={isSubmitting}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="brand-manager__button brand-manager__button--primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default BrandManager;