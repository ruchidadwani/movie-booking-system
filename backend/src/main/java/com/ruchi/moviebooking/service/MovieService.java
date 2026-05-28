package com.ruchi.moviebooking.service;

import com.ruchi.moviebooking.entity.Movie;
import com.ruchi.moviebooking.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieService {

    @Autowired
    private MovieRepository movieRepository;

    // Add movie
    public Movie addMovie(Movie movie) {

        return movieRepository.save(movie);
    }

    // Get all movies
    public List<Movie> getAllMovies() {

        return movieRepository.findAll();
    }
}