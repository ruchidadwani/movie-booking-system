package com.ruchi.moviebooking.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "shows")

@Data
@NoArgsConstructor
@AllArgsConstructor

public class Show {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many shows can have same movie
    @ManyToOne
    @JoinColumn(name = "movie_id")
    private Movie movie;

    // Many shows can happen in same theater
    @ManyToOne
    @JoinColumn(name = "theater_id")
    private Theater theater;

    private LocalDateTime showTime;

    private Double ticketPrice;
}