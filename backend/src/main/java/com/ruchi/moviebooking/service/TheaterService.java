package com.ruchi.moviebooking.service;

import com.ruchi.moviebooking.entity.Theater;
import com.ruchi.moviebooking.repository.TheaterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TheaterService {

    @Autowired
    private TheaterRepository theaterRepository;

    // Add theater
    public Theater addTheater(Theater theater) {

        return theaterRepository.save(theater);
    }

    // Get all theaters
    public List<Theater> getAllTheaters() {

        return theaterRepository.findAll();
    }
}