import React, { useState, useEffect } from 'react';
import { Plus, Car } from 'lucide-react';
import { vehicleService } from '../../services/api';
import VehicleTable from '../../components/VehicleTable/VehicleTable';
import VehicleForm from '../../components/VehicleForm/VehicleForm';
import VehicleDetails from '../../components/VehicleDetails/VehicleDetails';
import SearchFilter from '../../components/SearchFilter/SearchFilter';
import Modal from '../../components/Modal/Modal';
import './VehicleList.scss';

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add', 'edit', 'view'
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadVehicles();
  }, []);

  useEffect(() => {
    setFilteredVehicles(vehicles);
  }, [vehicles]);

  const loadVehicles = async () => {
    try {
      setIsLoading(true);
      const response = await vehicleService.getAll();
      setVehicles(response.data || []);
    } catch (error) {
      console.error('Erro ao carregar veículos:', error);
      setMessage('Erro ao carregar veículos. Tente novamente.');
      setVehicles([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilter = (filters) => {
    let filtered = vehicles;

    if (filters.modelo) {
      filtered = filtered.filter(vehicle =>
        vehicle.modelo.toLowerCase().includes(filters.modelo.toLowerCase())
      );
    }

    if (filters.marca) {
      filtered = filtered.filter(vehicle =>
        vehicle.marca && vehicle.marca.toLowerCase().includes(filters.marca.toLowerCase())
      );
    }

    if (filters.status) {
      filtered = filtered.filter(vehicle => vehicle.status === filters.status);
    }

    setFilteredVehicles(filtered);
  };

  const handleClearFilter = () => {
    setFilteredVehicles(vehicles);
  };

  const openAddModal = () => {
    setModalType('add');
    setSelectedVehicle(null);
    setIsModalOpen(true);
  };

  const openEditModal = (vehicle) => {
    setModalType('edit');
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const openViewModal = (vehicle) => {
    setModalType('view');
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVehicle(null);
    setModalType('');
  };

  const handleSubmit = async (vehicleData) => {
    try {
      setIsSubmitting(true);
      
      if (modalType === 'add') {
        console.log('Creating vehicle:', vehicleData);
        
        await vehicleService.create(vehicleData);
        setMessage('Veículo criado com sucesso!');
      } else if (modalType === 'edit') {
        await vehicleService.update(selectedVehicle.id, vehicleData);
        setMessage('Veículo atualizado com sucesso!');
      }

      closeModal();
      loadVehicles();
    } catch (error) {
      console.error('Erro ao salvar veículo:', error);
      setMessage('Erro ao salvar veículo. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (vehicle) => {
    if (!window.confirm(`Tem certeza que deseja excluir o veículo "${vehicle.modelo}"?`)) {
      return;
    }

    try {
      await vehicleService.delete(vehicle.id);
      setMessage('Veículo excluído com sucesso!');
      loadVehicles();
    } catch (error) {
      console.error('Erro ao excluir veículo:', error);
      setMessage('Erro ao excluir veículo. Tente novamente.');
    }
  };

  const getModalTitle = () => {
    switch (modalType) {
      case 'add':
        return 'Novo Veículo';
      case 'edit':
        return 'Editar Veículo';
      case 'view':
        return 'Detalhes do Veículo';
      default:
        return '';
    }
  };

  return (
    <div className="vehicle-list">
      <div className="vehicle-list__header">
        <div className="vehicle-list__title-section">
          <Car className="vehicle-list__icon" size={24} />
          <h1 className="vehicle-list__title">Estoque de Veículos</h1>
        </div>
        <button
          onClick={openAddModal}
          className="vehicle-list__add-button"
        >
          <Plus size={18} />
          Novo Veículo
        </button>
      </div>

      {message && (
        <div className="vehicle-list__message">
          {message}
        </div>
      )}

      <SearchFilter
        onFilter={handleFilter}
        onClear={handleClearFilter}
      />

      <VehicleTable
        vehicles={filteredVehicles}
        onEdit={openEditModal}
        onDelete={handleDelete}
        onView={openViewModal}
        isLoading={isLoading}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={getModalTitle()}
        size={modalType === 'view' ? 'medium' : 'large'}
      >
        {modalType === 'view' ? (
          <VehicleDetails vehicle={selectedVehicle} />
        ) : (
          <VehicleForm
            vehicle={selectedVehicle}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            isLoading={isSubmitting}
          />
        )}
      </Modal>
    </div>
  );
};

export default VehicleList;