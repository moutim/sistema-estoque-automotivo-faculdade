import React from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import { STATUS_LABELS } from '../../utils/constants';
import './VehicleTable.scss';

const VehicleTable = ({ vehicles, onEdit, onDelete, onView, isLoading }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const formatKilometers = (km) => {
    return new Intl.NumberFormat('pt-BR').format(km);
  };

  if (isLoading) {
    return (
      <div className="vehicle-table__loading">
        <div className="vehicle-table__loading-spinner"></div>
        <p>Carregando veículos...</p>
      </div>
    );
  }

  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="vehicle-table__empty">
        <p>Nenhum veículo encontrado</p>
      </div>
    );
  }

  return (
    <div className="vehicle-table">
      <div className="vehicle-table__container">
        <table className="vehicle-table__table">
          <thead>
            <tr>
              <th>Modelo</th>
              <th>Marca</th>
              <th>Ano</th>
              <th>Cor</th>
              <th>Preço</th>
              <th>Quilometragem</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id}>
                <td className="vehicle-table__model">{vehicle.modelo}</td>
                <td>{vehicle.marca || '-'}</td>
                <td>{vehicle.anoFabricacao}</td>
                <td>
                  <span className="vehicle-table__color">
                    {vehicle.cor}
                  </span>
                </td>
                <td className="vehicle-table__price">
                  {formatPrice(vehicle.preco)}
                </td>
                <td>{formatKilometers(vehicle.quilometragem)} km</td>
                <td>
                  <span className={`vehicle-table__status vehicle-table__status--${vehicle.status.toLowerCase()}`}>
                    {STATUS_LABELS[vehicle.status]}
                  </span>
                </td>
                <td>
                  <div className="vehicle-table__actions">
                    <button
                      onClick={() => onView(vehicle)}
                      className="vehicle-table__action vehicle-table__action--view"
                      title="Visualizar"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => onEdit(vehicle)}
                      className="vehicle-table__action vehicle-table__action--edit"
                      title="Editar"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(vehicle)}
                      className="vehicle-table__action vehicle-table__action--delete"
                      title="Excluir"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VehicleTable;