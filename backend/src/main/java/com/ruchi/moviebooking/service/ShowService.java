package com.ruchi.moviebooking.service;

import com.ruchi.moviebooking.entity.Show;
import com.ruchi.moviebooking.repository.ShowRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShowService {

    @Autowired
    private ShowRepository showRepository;

    // Add show
    public Show addShow(Show show) {

        return showRepository.save(show);
    }

    // Get all shows
    public List<Show> getAllShows() {

        return showRepository.findAll();
    }
}