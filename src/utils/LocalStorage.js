// src/utils/localStorage.js
// import React from "react";
// Patient functions
export const getPatients = () => {
  try {
    const patients = localStorage.getItem('patients');
    return patients ? JSON.parse(patients) : [];
  } catch (error) {
    console.error('Error getting patients from localStorage:', error);
    return [];
  }
};

export const savePatients = (patients) => {
  try {
    localStorage.setItem('patients', JSON.stringify(patients));
    return true;
  } catch (error) {
    console.error('Error saving patients to localStorage:', error);
    return false;
  }
};

export const addPatient = (patient) => {
  const patients = getPatients();
  const newPatient = { ...patient, id: Date.now().toString() };
  const updatedPatients = [...patients, newPatient];
  return savePatients(updatedPatients);
};

export const updatePatient = (id, updatedData) => {
  const patients = getPatients();
  const updatedPatients = patients.map(patient =>
    patient.id === id ? { ...patient, ...updatedData } : patient
  );
  return savePatients(updatedPatients);
};

export const deletePatient = (id) => {
  const patients = getPatients();
  const updatedPatients = patients.filter(patient => patient.id !== id);
  return savePatients(updatedPatients);
};

// Doctor functions
export const getDoctors = () => {
  try {
    const doctors = localStorage.getItem('doctors');
    return doctors ? JSON.parse(doctors) : [];
  } catch (error) {
    console.error('Error getting doctors from localStorage:', error);
    return [];
  }
};

export const saveDoctors = (doctors) => {
  try {
    localStorage.setItem('doctors', JSON.stringify(doctors));
    return true;
  } catch (error) {
    console.error('Error saving doctors to localStorage:', error);
    return false;
  }
};

export const addDoctor = (doctor) => {
  const doctors = getDoctors();
  const newDoctor = { ...doctor, id: Date.now().toString() };
  const updatedDoctors = [...doctors, newDoctor];
  return saveDoctors(updatedDoctors);
};

export const updateDoctor = (id, updatedData) => {
  const doctors = getDoctors();
  const updatedDoctors = doctors.map(doctor =>
    doctor.id === id ? { ...doctor, ...updatedData } : doctor
  );
  return saveDoctors(updatedDoctors);
};

export const deleteDoctor = (id) => {
  const doctors = getDoctors();
  const updatedDoctors = doctors.filter(doctor => doctor.id !== id);
  return saveDoctors(updatedDoctors);
};

// Appointment functions
export const getAppointments = () => {
  try {
    const appointments = localStorage.getItem('appointments');
    return appointments ? JSON.parse(appointments) : [];
  } catch (error) {
    console.error('Error getting appointments from localStorage:', error);
    return [];
  }
};

export const saveAppointments = (appointments) => {
  try {
    localStorage.setItem('appointments', JSON.stringify(appointments));
    return true;
  } catch (error) {
    console.error('Error saving appointments to localStorage:', error);
    return false;
  }
};

export const addAppointment = (appointment) => {
  const appointments = getAppointments();
  const newAppointment = { ...appointment, id: Date.now().toString() };
  const updatedAppointments = [...appointments, newAppointment];
  return saveAppointments(updatedAppointments);
};

export const updateAppointment = (id, updatedData) => {
  const appointments = getAppointments();
  const updatedAppointments = appointments.map(appointment =>
    appointment.id === id ? { ...appointment, ...updatedData } : appointment
  );
  return saveAppointments(updatedAppointments);
};

export const deleteAppointment = (id) => {
  const appointments = getAppointments();
  const updatedAppointments = appointments.filter(appointment => appointment.id !== id);
  return saveAppointments(updatedAppointments);
};

// Billing functions
export const getBills = () => {
  try {
    const bills = localStorage.getItem('bills');
    return bills ? JSON.parse(bills) : [];
  } catch (error) {
    console.error('Error getting bills from localStorage:', error);
    return [];
  }
};

export const saveBills = (bills) => {
  try {
    localStorage.setItem('bills', JSON.stringify(bills));
    return true;
  } catch (error) {
    console.error('Error saving bills to localStorage:', error);
    return false;
  }
};

export const addBill = (bill) => {
  const bills = getBills();
  const newBill = { ...bill, id: Date.now().toString() };
  const updatedBills = [...bills, newBill];
  return saveBills(updatedBills);
};

export const updateBill = (id, updatedData) => {
  const bills = getBills();
  const updatedBills = bills.map(bill =>
    bill.id === id ? { ...bill, ...updatedData } : bill
  );
  return saveBills(updatedBills);
};

export const deleteBill = (id) => {
  const bills = getBills();
  const updatedBills = bills.filter(bill => bill.id !== id);
  return saveBills(updatedBills);
};

// Utility functions
export const clearAllData = () => {
  try {
    localStorage.removeItem('patients');
    localStorage.removeItem('doctors');
    localStorage.removeItem('appointments');
    localStorage.removeItem('bills');
    return true;
  } catch (error) {
    console.error('Error clearing all data:', error);
    return false;
  }
};

export const exportData = () => {
  try {
    const data = {
      patients: getPatients(),
      doctors: getDoctors(),
      appointments: getAppointments(),
      bills: getBills(),
      exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `clinic_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    return true;
  } catch (error) {
    console.error('Error exporting data:', error);
    return false;
  }
};

export const importData = (file) => {
  return new Promise((resolve, reject) => {
    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          
          if (data.patients) savePatients(data.patients);
          if (data.doctors) saveDoctors(data.doctors);
          if (data.appointments) saveAppointments(data.appointments);
          if (data.bills) saveBills(data.bills);
          
          resolve(true);
        } catch (parseError) {
          reject('Invalid JSON file');
        }
      };
      reader.onerror = () => reject('Error reading file');
      reader.readAsText(file);
    } catch (error) {
      reject('Error importing data');
    }
  });
};

// Initialize default data if empty
export const initializeDefaultData = () => {
  const patients = getPatients();
  const doctors = getDoctors();
  
  if (patients.length === 0) {
    const defaultPatients = [
      {
        id: '1',
        name: 'John Doe',
        age: '35',
        gender: 'Male',
        phone: '555-0123',
        email: 'john.doe@email.com',
        address: '123 Main St, City'
      },
      {
        id: '2',
        name: 'Jane Smith',
        age: '28',
        gender: 'Female',
        phone: '555-0124',
        email: 'jane.smith@email.com',
        address: '456 Oak St, City'
      }
    ];
    savePatients(defaultPatients);
  }
  
  if (doctors.length === 0) {
    const defaultDoctors = [
      {
        id: '1',
        name: 'Dr. Sarah Johnson',
        specialty: 'Cardiology',
        phone: '555-1001',
        email: 's.johnson@clinic.com',
        schedule: 'Mon-Wed-Fri 9AM-5PM',
        qualification: 'MD, Cardiology'
      },
      {
        id: '2',
        name: 'Dr. Michael Chen',
        specialty: 'Pediatrics',
        phone: '555-1002',
        email: 'm.chen@clinic.com',
        schedule: 'Tue-Thu-Sat 10AM-6PM',
        qualification: 'MD, Pediatrics'
      }
    ];
    saveDoctors(defaultDoctors);
  }
};

// Get statistics
export const getStatistics = () => {
  const patients = getPatients();
  const doctors = getDoctors();
  const appointments = getAppointments();
  const bills = getBills();
  
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(app => app.date === today);
  
  const totalRevenue = bills
    .filter(bill => bill.status === 'Paid')
    .reduce((sum, bill) => sum + (parseFloat(bill.amount) || 0), 0);
  
  const pendingRevenue = bills
    .filter(bill => bill.status === 'Pending')
    .reduce((sum, bill) => sum + (parseFloat(bill.amount) || 0), 0);
  
  return {
    totalPatients: patients.length,
    totalDoctors: doctors.length,
    totalAppointments: appointments.length,
    todayAppointments: todayAppointments.length,
    totalRevenue,
    pendingRevenue
  };
};