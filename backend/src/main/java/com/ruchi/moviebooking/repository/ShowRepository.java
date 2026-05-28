package com.ruchi.moviebooking.repository;

import com.ruchi.moviebooking.entity.Show;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShowRepository
        extends JpaRepository<Show, Long> {
}