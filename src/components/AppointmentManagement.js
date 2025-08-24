// src/components/AppointmentManagement.js
import React, { useState } from 'react';

const AppointmentManagement = ({ appointments, setAppointments, patients, doctors }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    reason: '',
    status: 'Scheduled'
  });
  const [editingAppointment, setEditingAppointment] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const patient = patients.find(p => p.id === formData.patientId);
    const doctor = doctors.find(d => d.id === formData.doctorId);
    
    const appointmentData = {
      ...formData,
      id: editingAppointment ? editingAppointment.id : Date.now().toString(),
      patientName: patient ? patient.name : 'Unknown',
      doctorName: doctor ? doctor.name : 'Unknown'
    };

    if (editingAppointment) {
      const updatedAppointments = appointments.map(appointment =>
        appointment.id === editingAppointment.id ? appointmentData : appointment
      );
      setAppointments(updatedAppointments);
    } else {
      setAppointments([...appointments, appointmentData]);
    }
    
    setShowModal(false);
    setFormData({ id: '', patientId: '', doctorId: '', date: '', time: '', reason: '', status: 'Scheduled' });
    setEditingAppointment(null);
  };

  const handleEdit = (appointment) => {
    setFormData(appointment);
    setEditingAppointment(appointment);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      setAppointments(appointments.filter(appointment => appointment.id !== id));
    }
  };

  const updateStatus = (id, newStatus) => {
    setAppointments(appointments.map(appointment =>
      appointment.id === id ? { ...appointment, status: newStatus } : appointment
    ));
  };

  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Appointment Management</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Schedule Appointment
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(appointment => (
              <tr key={appointment.id}>
                <td>{appointment.patientName}</td>
                <td>{appointment.doctorName}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.reason}</td>
                <td>
                  <select
                    value={appointment.status}
                    onChange={(e) => updateStatus(appointment.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="No Show">No Show</option>
                  </select>
                </td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(appointment)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(appointment.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingAppointment ? 'Edit Appointment' : 'Schedule New Appointment'}</h3>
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
                <select
                  value={formData.doctorId}
                  onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                  required
                >
                  <option value="">Select Doctor</option>
                  {doctors.map(doctor => (
                    <option key={doctor.id} value={doctor.id}>{doctor.name} ({doctor.specialty})</option>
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
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Reason for appointment"
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="No Show">No Show</option>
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

export default AppointmentManagement;