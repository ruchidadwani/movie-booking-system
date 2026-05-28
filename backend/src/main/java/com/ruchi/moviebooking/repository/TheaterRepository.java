package com.ruchi.moviebooking.repository;

import com.ruchi.moviebooking.entity.Theater;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TheaterRepository
        extends JpaRepository<Theater, Long> {
}