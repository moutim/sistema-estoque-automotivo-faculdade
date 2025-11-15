import React, { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { VEHICLE_STATUS, STATUS_LABELS } from '../../utils/constants';
import { brandService } from '../../services/api';
import './SearchFilter.scss';

const SearchFilter = ({ onFilter, onClear }) => {
  const [filters, setFilters] = useState({
    modelo: '',
    marca: '',
    status: ''
  });

  const [brands, setBrands] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      const response = await brandService.getAll();
      setBrands(response.data || []);
    } catch (error) {
      console.error('Erro ao carregar marcas:', error);
      setBrands([]);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = {
      ...filters,
      [name]: value
    };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleClear = () => {
    const clearedFilters = {
      modelo: '',
      marca: '',
      status: ''
    };
    setFilters(clearedFilters);
    onClear();
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="search-filter">
      <div className="search-filter__header">
        <div className="search-filter__search">
          <div className="search-filter__search-input">
            <Search className="search-filter__search-icon" size={20} />
            <input
              type="text"
              name="modelo"
              value={filters.modelo}
              onChange={handleFilterChange}
              placeholder="Buscar por modelo..."
              className="search-filter__input"
            />
          </div>
        </div>

        <div className="search-filter__actions">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className={`search-filter__toggle ${isExpanded ? 'search-filter__toggle--active' : ''}`}
          >
            <Filter size={18} />
            Filtros
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClear}
              className="search-filter__clear"
            >
              <X size={18} />
              Limpar
            </button>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="search-filter__expanded">
          <div className="search-filter__grid">
            <div className="search-filter__group">
              <label htmlFor="marca" className="search-filter__label">
                Marca
              </label>
              <select
                id="marca"
                name="marca"
                value={filters.marca}
                onChange={handleFilterChange}
                className="search-filter__select"
              >
                <option value="">Todas as marcas</option>
                {brands.map((brand, index) => (
                  <option key={`${brand.nome}-${index}`} value={brand.nome}>
                    {brand.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="search-filter__group">
              <label htmlFor="status" className="search-filter__label">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="search-filter__select"
              >
                <option value="">Todos os status</option>
                {Object.values(VEHICLE_STATUS).map(status => (
                  <option key={status} value={status}>
                    {STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;