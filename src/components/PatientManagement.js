// src/components/PatientManagement.js
import React, { useState } from 'react';
import { addPatient, updatePatient, deletePatient,getPatients } from '../utils/LocalStorage';

const PatientManagement = ({ patients, setPatients }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    address: ''
  });
  const [editingPatient, setEditingPatient] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
// Then in handleSubmit:
if (editingPatient) {
  updatePatient(editingPatient.id, formData);
  setPatients(getPatients()); // Reload from localStorage
} else {
  addPatient(formData);
  setPatients(getPatients()); // Reload from localStorage
}
    
    setShowModal(false);
    setFormData({ id: '', name: '', age: '', gender: '', phone: '', email: '', address: '' });
    setEditingPatient(null);
  };

  const handleEdit = (patient) => {
    setFormData(patient);
    setEditingPatient(patient);
    setShowModal(true);
  };

  const handleDelete = (id) => {
deletePatient(id);
setPatients(getPatients());
    }


  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Patient Management</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Add New Patient
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.phone}</td>
                <td>{patient.email}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(patient)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(patient.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingPatient ? 'Edit Patient' : 'Add New Patient'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  placeholder="Age"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Address"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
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
  )};

export default PatientManagement;