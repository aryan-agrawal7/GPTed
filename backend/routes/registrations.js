const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect } = require('../middleware/auth');

// @route   GET /api/registrations
// @desc    Get all registrations for logged in user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user.id })
      .populate('event', 'title date time venue category')
      .sort({ registeredAt: -1 });

    res.json({
      success: true,
      count: registrations.length,
      registrations
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   GET /api/registrations/event/:eventId
// @desc    Get all registrations for a specific event
// @access  Private (Organizer/Admin)
router.get('/event/:eventId', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Only organizer or admin can view registrations
    if (event.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ error: 'Not authorized to view registrations' });
    }

    const registrations = await Registration.find({ event: req.params.eventId })
      .populate('user', 'name email phone college')
      .sort({ registeredAt: -1 });

    res.json({
      success: true,
      count: registrations.length,
      registrations
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   POST /api/registrations
// @desc    Register for an event
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { event, teamName, teamMembers } = req.body;

    // Check if event exists
    const eventData = await Event.findById(event);
    if (!eventData) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      event,
      user: req.user.id
    });

    if (existingRegistration) {
      return res.status(400).json({ error: 'Already registered for this event' });
    }

    // Check if event is full
    if (eventData.registeredParticipants >= eventData.maxParticipants) {
      return res.status(400).json({ error: 'Event is full' });
    }

    // Create registration
    const registration = await Registration.create({
      event,
      user: req.user.id,
      teamName,
      teamMembers
    });

    // Update event participant count
    eventData.registeredParticipants += 1;
    await eventData.save();

    res.status(201).json({
      success: true,
      registration
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   DELETE /api/registrations/:id
// @desc    Cancel registration
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    // Check if user owns the registration
    if (registration.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ error: 'Not authorized to cancel this registration' });
    }

    // Update event participant count
    const event = await Event.findById(registration.event);
    if (event) {
      event.registeredParticipants -= 1;
      await event.save();
    }

    await registration.deleteOne();

    res.json({
      success: true,
      message: 'Registration cancelled successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
