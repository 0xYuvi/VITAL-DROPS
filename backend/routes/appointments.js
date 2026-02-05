const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  getAppointmentsByDonor,
  getAppointmentsByHospital
} = require('../controllers/appointmentController');

// POST /api/appointments - Create a new appointment
router.post('/', createAppointment);

// GET /api/appointments - Get all appointments
router.get('/', getAppointments);

// GET /api/appointments/:id - Get appointment by ID
router.get('/:id', getAppointmentById);

// PUT /api/appointments/:id - Update appointment
router.put('/:id', updateAppointment);

// GET /api/appointments/donor/:donorId - Get appointments by donor
router.get('/donor/:donorId', getAppointmentsByDonor);

// GET /api/appointments/hospital/:hospitalId - Get appointments by hospital
router.get('/hospital/:hospitalId', getAppointmentsByHospital);

module.exports = router;