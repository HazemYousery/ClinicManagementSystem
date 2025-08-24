// src/components/Dashboard.js
import React from 'react';

const Dashboard = ({ patients, doctors, appointments, bills }) => {
  const stats = [
    { label: 'Total Patients', value: patients.length, icon: '👥', color: 'blue' },
    { label: 'Total Doctors', value: doctors.length, icon: '👨‍⚕️', color: 'green' },
    { label: 'Today\'s Appointments', value: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length, icon: '📅', color: 'orange' },
    { label: 'Total Revenue', value: bills.reduce((total, bill) => total + bill.amount, 0), icon: '💰', color: 'purple' }
  ];

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-sections">
        <div className="recent-section">
          <h3>Recent Appointments</h3>
          <div className="recent-list">
            {appointments.slice(0, 5).map(appointment => (
              <div key={appointment.id} className="recent-item">
                <span>{appointment.patientName}</span>
                <span>{appointment.date}</span>
                <span>{appointment.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="recent-section">
          <h3>Recent Patients</h3>
          <div className="recent-list">
            {patients.slice(0, 5).map(patient => (
              <div key={patient.id} className="recent-item">
                <span>{patient.name}</span>
                <span>{patient.phone}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;