// src/App.js (updated)
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientManagement from './components/PatientManagement';
import AppointmentManagement from './components/AppointmentManagement';
import DoctorManagement from './components/DoctorManagement';
import Billing from './components/Billing';
import { 
  getPatients, 
  getDoctors, 
  getAppointments, 
  getBills,
  initializeDefaultData 
} from './utils/LocalStorage';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);

  // Load data from localStorage on component mount
  useEffect(() => {
    // Initialize default data if empty
    initializeDefaultData();
    
    // Load all data
    setPatients(getPatients());
    setDoctors(getDoctors());
    setAppointments(getAppointments());
    setBills(getBills());
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard patients={patients} doctors={doctors} appointments={appointments} bills={bills} />;
      case 'patients':
        return <PatientManagement patients={patients} setPatients={setPatients} />;
      case 'appointments':
        return <AppointmentManagement 
          appointments={appointments} 
          setAppointments={setAppointments}
          patients={patients}
          doctors={doctors}
        />;
      case 'doctors':
        return <DoctorManagement doctors={doctors} setDoctors={setDoctors} />;
      case 'billing':
        return <Billing bills={bills} setBills={setBills} patients={patients} />;
      default:
        return <Dashboard patients={patients} doctors={doctors} appointments={appointments} bills={bills} />;
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="app-body">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;