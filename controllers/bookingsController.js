const Booking = require("../models/Booking");
const Service = require("../models/Service");

// create booking (already had)
exports.create = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user._id,
      service: req.body.service,
      name: req.body.name,
      phone: req.body.phone,
      date: req.body.date
    });
    res.json(booking);
  } catch (err) {
    console.error('create booking error', err);
    res.status(500).json({ message: 'Server error creating booking' });
  }
};

// get bookings for current user
exports.myBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('service');
    res.json(bookings);
  } catch (err) {
    console.error('myBookings error', err);
    res.status(500).json({ message: 'Server error fetching bookings' });
  }
};

// cancel a booking (new)
// - Only the booking owner or an admin may cancel.
// - It sets status to "cancelled" and returns the updated booking.
exports.cancel = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const booking = await Booking.findById(bookingId);

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // allow only owner or admin
    // req.user was populated by auth middleware
    if (!booking.user.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    // If already cancelled, return a message
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Optionally populate service before returning
    await booking.populate('service');

    res.json({ message: 'Booking cancelled', booking });
  } catch (err) {
    console.error('cancel booking error', err);
    res.status(500).json({ message: 'Server error cancelling booking' });
  }
};
