package com.ruchi.moviebooking.controller;

import com.ruchi.moviebooking.entity.Show;
import com.ruchi.moviebooking.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/shows")
@CrossOrigin("*")

public class ShowController {

    @Autowired
    private ShowService showService;

    // Add show
    @PostMapping
    public Show addShow(
            @RequestBody Show show
    ) {

        return showService.addShow(show);
    }

    // Get all shows
    @GetMapping
    public List<Show> getAllShows() {

        return showService.getAllShows();
    }
}