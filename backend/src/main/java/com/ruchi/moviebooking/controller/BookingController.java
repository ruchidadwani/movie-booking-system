package com.ruchi.moviebooking.controller;

import com.ruchi.moviebooking.entity.Booking;
import com.ruchi.moviebooking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
@CrossOrigin("*")

public class BookingController {

    @Autowired
    private BookingService bookingService;

    // Create booking
    @PostMapping
    public Booking createBooking(
            @RequestBody Booking booking
    ) {

        return bookingService.createBooking(booking);
    }

    // Get all bookings
    @GetMapping
    public List<Booking> getAllBookings() {

        return bookingService.getAllBookings();
    }
}