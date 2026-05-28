package com.ruchi.moviebooking.service;

import com.ruchi.moviebooking.entity.Booking;
import com.ruchi.moviebooking.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    // Create booking
    public Booking createBooking(Booking booking) {

        booking.setBookingTime(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    // Get all bookings
    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }
}