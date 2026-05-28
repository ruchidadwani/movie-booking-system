package com.ruchi.moviebooking.controller;

import com.ruchi.moviebooking.dto.AuthResponse;
import com.ruchi.moviebooking.dto.LoginRequest;
import com.ruchi.moviebooking.dto.RegisterRequest;
import com.ruchi.moviebooking.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")

public class AuthController {

    @Autowired
    private AuthService authService;

    // REGISTER
    @PostMapping("/register")
    public String register(
            @RequestBody RegisterRequest request
    ) {

        return authService.register(request);
    }

    // LOGIN
    @PostMapping("/login")
    public AuthResponse login(
            @RequestBody LoginRequest request
    ) {

        return authService.login(request);
    }
}