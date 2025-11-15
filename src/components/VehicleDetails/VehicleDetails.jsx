import React from 'react';
import { Calendar, Palette, DollarSign, Gauge, Tag, Award } from 'lucide-react';
import { STATUS_LABELS } from '../../utils/constants';
import './VehicleDetails.scss';

const VehicleDetails = ({ vehicle }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const formatKilometers = (km) => {
    return new Intl.NumberFormat('pt-BR').format(km);
  };

  return (
    <div className="vehicle-details">
      <div className="vehicle-details__header">
        <h3 className="vehicle-details__title">{vehicle.modelo}</h3>
        <span className={`vehicle-details__status vehicle-details__status--${vehicle.status.toLowerCase()}`}>
          {STATUS_LABELS[vehicle.status]}
        </span>
      </div>

      <div className="vehicle-details__grid">
        <div className="vehicle-details__item">
          <div className="vehicle-details__icon">
            <Tag size={20} />
          </div>
          <div className="vehicle-details__content">
            <span className="vehicle-details__label">Marca</span>
            <span className="vehicle-details__value">{vehicle.marca || 'Não informado'}</span>
          </div>
        </div>

        <div className="vehicle-details__item">
          <div className="vehicle-details__icon">
            <Calendar size={20} />
          </div>
          <div className="vehicle-details__content">
            <span className="vehicle-details__label">Ano de Fabricação</span>
            <span className="vehicle-details__value">{vehicle.anoFabricacao}</span>
          </div>
        </div>

        <div className="vehicle-details__item">
          <div className="vehicle-details__icon">
            <Palette size={20} />
          </div>
          <div className="vehicle-details__content">
            <span className="vehicle-details__label">Cor</span>
            <span className="vehicle-details__value">{vehicle.cor}</span>
          </div>
        </div>

        <div className="vehicle-details__item">
          <div className="vehicle-details__icon">
            <DollarSign size={20} />
          </div>
          <div className="vehicle-details__content">
            <span className="vehicle-details__label">Preço</span>
            <span className="vehicle-details__value vehicle-details__value--price">
              {formatPrice(vehicle.preco)}
            </span>
          </div>
        </div>

        <div className="vehicle-details__item">
          <div className="vehicle-details__icon">
            <Gauge size={20} />
          </div>
          <div className="vehicle-details__content">
            <span className="vehicle-details__label">Quilometragem</span>
            <span className="vehicle-details__value">{formatKilometers(vehicle.quilometragem)} km</span>
          </div>
        </div>

        <div className="vehicle-details__item">
          <div className="vehicle-details__icon">
            <Award size={20} />
          </div>
          <div className="vehicle-details__content">
            <span className="vehicle-details__label">ID do Veículo</span>
            <span className="vehicle-details__value">#{vehicle.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;