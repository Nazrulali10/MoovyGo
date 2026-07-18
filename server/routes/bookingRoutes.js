const express = require('express')
const bookingRouter = express.Router()
const bookingController = require('../controllers/bookingController')
const authUser = require('../middlewares/authUser')

bookingRouter.post('/submitbooking',authUser,bookingController.submitBooking)
bookingRouter.get('/getbookings',bookingController.getBookings)
bookingRouter.get('/getmybookings',authUser,bookingController.getMyBookings)

module.exports = bookingRouter