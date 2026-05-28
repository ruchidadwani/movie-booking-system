package com.ruchi.moviebooking.controller;

import com.ruchi.moviebooking.entity.Movie;
import com.ruchi.moviebooking.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/movies")
@CrossOrigin("*")

public class MovieController {

    @Autowired
    private MovieService movieService;

    // Add movie
    @PostMapping
    public Movie addMovie(
            @RequestBody Movie movie
    ) {

        return movieService.addMovie(movie);
    }

    // Get all movies
    @GetMapping
    public List<Movie> getAllMovies() {

        return movieService.getAllMovies();
    }
}