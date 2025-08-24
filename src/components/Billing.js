// src/components/Billing.js
import React, { useState } from 'react';

const Billing = ({ bills, setBills, patients }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    patientId: '',
    date: '',
    description: '',
    amount: '',
    status: 'Pending'
  });
  const [editingBill, setEditingBill] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const patient = patients.find(p => p.id === formData.patientId);
    
    const billData = {
      ...formData,
      id: editingBill ? editingBill.id : Date.now().toString(),
      patientName: patient ? patient.name : 'Unknown',
      amount: parseFloat(formData.amount)
    };

    if (editingBill) {
      const updatedBills = bills.map(bill =>
        bill.id === editingBill.id ? billData : bill
      );
      setBills(updatedBills);
    } else {
      setBills([...bills, billData]);
    }
    
    setShowModal(false);
    setFormData({ id: '', patientId: '', date: '', description: '', amount: '', status: 'Pending' });
    setEditingBill(null);
  };

  const handleEdit = (bill) => {
    setFormData({
      ...bill,
      amount: bill.amount.toString()
    });
    setEditingBill(bill);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      setBills(bills.filter(bill => bill.id !== id));
    }
  };

  const updateStatus = (id, newStatus) => {
    setBills(bills.map(bill =>
      bill.id === id ? { ...bill, status: newStatus } : bill
    ));
  };

  const totalRevenue = bills.reduce((sum, bill) => sum + (bill.status === 'Paid' ? bill.amount : 0), 0);
  const pendingAmount = bills.reduce((sum, bill) => sum + (bill.status === 'Pending' ? bill.amount : 0), 0);

  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Billing Management</h2>
        <div className="billing-stats">
          <span className="stat-item">Total Revenue: ${totalRevenue.toFixed(2)}</span>
          <span className="stat-item">Pending: ${pendingAmount.toFixed(2)}</span>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Create New Bill
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map(bill => (
              <tr key={bill.id}>
                <td>{bill.patientName}</td>
                <td>{bill.date}</td>
                <td>{bill.description}</td>
                <td>${bill.amount.toFixed(2)}</td>
                <td>
                  <select
                    value={bill.status}
                    onChange={(e) => updateStatus(bill.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(bill)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(bill.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingBill ? 'Edit Bill' : 'Create New Bill'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <select
                  value={formData.patientId}
                  onChange={(e) => setFormData({...formData, patientId: e.target.value})}
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>{patient.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Bill description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  placeholder="Amount"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  step="0.01"
                  min="0"
                  required
                />
              </div>
              <div className="form-group">
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;