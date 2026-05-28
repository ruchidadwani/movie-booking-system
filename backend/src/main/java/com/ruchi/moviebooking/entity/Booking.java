package com.ruchi.moviebooking.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")

@Data
@NoArgsConstructor
@AllArgsConstructor

public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Booking belongs to one user
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Booking belongs to one show
    @ManyToOne
    @JoinColumn(name = "show_id")
    private Show show;

    private Integer numberOfSeats;

    private Double totalAmount;

    private LocalDateTime bookingTime;
}