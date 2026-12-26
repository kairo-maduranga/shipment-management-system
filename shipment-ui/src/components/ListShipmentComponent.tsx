import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteShipment, getShipments } from '../services/ShipmentService';
import type { Shipment } from '../types/Shipment';

const badgeClass = (status: string): string => {
  if (status === 'DELIVERED') return 'bg-success';
  if (status === 'IN_TRANSIT') return 'bg-warning text-dark';
  return 'bg-secondary';
};

const ListShipmentComponent: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();

  const fetchShipments = async () => {
    try {
      const data = await getShipments();
      setShipments(data);
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to fetch shipments:', error);
      setErrorMessage('Could not load the shipments. Is the back end running?');
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  const handleAddShipment = () => {
    navigate('/add-shipment');
  };

  const handleEditShipment = (id: string) => {
    navigate(`/edit-shipment/${id}`);
  };

  const handleDeleteShipment = async (id: string) => {
    try {
      await deleteShipment(id);
      setShipments((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Failed to delete shipment:', error);
      setErrorMessage('Failed to delete the shipment.');
    }
  };

  return (
    <div>
      <h3 className="text-primary">
        Shipment List <span className="badge bg-secondary">{shipments.length}</span>
      </h3>

      <button className="btn btn-primary mb-3" onClick={handleAddShipment}>
        Add Shipment
      </button>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
      {shipments.length === 0 && !errorMessage ? (
        <p className="text-muted">No shipments found.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Sender</th>
              <th>Receiver</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.id}>
                <td>{shipment.id}</td>
                <td>{shipment.senderName}</td>
                <td>{shipment.receiverName}</td>
                <td>{shipment.destination}</td>
                <td>
                  <span className={`badge ${badgeClass(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEditShipment(shipment.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteShipment(shipment.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListShipmentComponent;
