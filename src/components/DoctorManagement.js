// src/components/DoctorManagement.js
import React, { useState } from 'react';

const DoctorManagement = ({ doctors, setDoctors }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    specialty: '',
    phone: '',
    email: '',
    schedule: '',
    qualification: ''
  });
  const [editingDoctor, setEditingDoctor] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingDoctor) {
      const updatedDoctors = doctors.map(doctor =>
        doctor.id === editingDoctor.id ? { ...formData, id: editingDoctor.id } : doctor
      );
      setDoctors(updatedDoctors);
    } else {
      const newDoctor = {
        ...formData,
        id: Date.now().toString()
      };
      setDoctors([...doctors, newDoctor]);
    }
    
    setShowModal(false);
    setFormData({ id: '', name: '', specialty: '', phone: '', email: '', schedule: '', qualification: '' });
    setEditingDoctor(null);
  };

  const handleEdit = (doctor) => {
    setFormData(doctor);
    setEditingDoctor(doctor);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(doctors.filter(doctor => doctor.id !== id));
    }
  };

  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Doctor Management</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Add New Doctor
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialty</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Schedule</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map(doctor => (
              <tr key={doctor.id}>
                <td>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.phone}</td>
                <td>{doctor.email}</td>
                <td>{doctor.schedule}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(doctor)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(doctor.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</h3>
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
                  type="text"
                  placeholder="Specialty"
                  value={formData.specialty}
                  onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                  required
                />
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
                <input
                  type="text"
                  placeholder="Schedule (e.g., Mon-Fri 9AM-5PM)"
                  value={formData.schedule}
                  onChange={(e) => setFormData({...formData, schedule: e.target.value})}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={(e) => setFormData({...formData, qualification: e.target.value})}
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
  );
};

export default DoctorManagement;