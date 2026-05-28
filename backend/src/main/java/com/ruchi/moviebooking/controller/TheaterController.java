package com.ruchi.moviebooking.controller;

import com.ruchi.moviebooking.entity.Theater;
import com.ruchi.moviebooking.service.TheaterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/theaters")
@CrossOrigin("*")

public class TheaterController {

    @Autowired
    private TheaterService theaterService;

    // Add theater
    @PostMapping
    public Theater addTheater(
            @RequestBody Theater theater
    ) {

        return theaterService.addTheater(theater);
    }

    // Get all theaters
    @GetMapping
    public List<Theater> getAllTheaters() {

        return theaterService.getAllTheaters();
    }
}