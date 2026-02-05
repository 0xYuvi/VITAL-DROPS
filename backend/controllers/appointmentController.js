const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Hospital = require('../models/Hospital');

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private
const createAppointment = async (req, res) => {
  try {
    const { donorId, hospitalId, appointmentDate, appointmentTime, bloodType, notes } = req.body;

    // Verify donor exists
    const donor = await User.findById(donorId);
    if (!donor) {
      return res.status(404).json({ error: 'Donor not found' });
    }

    // Verify hospital exists
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    // Create appointment
    const appointment = new Appointment({
      donor: donorId,
      hospital: hospitalId,
      appointmentDate,
      appointmentTime,
      bloodType,
      notes
    });

    const savedAppointment = await appointment.save();
    
    // Populate donor and hospital details
    await savedAppointment.populate('donor hospital');
    
    res.status(201).json(savedAppointment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create appointment' });
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Public
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('donor', 'name email bloodType')
      .populate('hospital', 'name email');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

// @desc    Get appointment by ID
// @route   GET /api/appointments/:id
// @access  Public
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('donor', 'name email bloodType')
      .populate('hospital', 'name email');
    
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointment' });
  }
};

// @desc    Update appointment
// @route   PUT /api/appointments/:id
// @access  Public
const updateAppointment = async (req, res) => {
  try {
    const { status, donationConfirmed, confirmationTime } = req.body;

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    // Update fields
    if (status) appointment.status = status;
    if (donationConfirmed !== undefined) {
      appointment.donationConfirmed = donationConfirmed;
      if (donationConfirmed && confirmationTime) {
        appointment.confirmationTime = confirmationTime;
      }
    }

    const updatedAppointment = await appointment.save();
    
    // Populate donor and hospital details
    await updatedAppointment.populate('donor hospital');
    
    res.json(updatedAppointment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update appointment' });
  }
};

// @desc    Get appointments by donor
// @route   GET /api/appointments/donor/:donorId
// @access  Public
const getAppointmentsByDonor = async (req, res) => {
  try {
    const appointments = await Appointment.find({ donor: req.params.donorId })
      .populate('hospital', 'name email')
      .sort({ appointmentDate: -1 });
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

// @desc    Get appointments by hospital
// @route   GET /api/appointments/hospital/:hospitalId
// @access  Public
const getAppointmentsByHospital = async (req, res) => {
  try {
    const appointments = await Appointment.find({ hospital: req.params.hospitalId })
      .populate('donor', 'name email bloodType')
      .sort({ appointmentDate: -1 });
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  getAppointmentsByDonor,
  getAppointmentsByHospital
};