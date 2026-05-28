package com.ruchi.moviebooking.service;

import com.ruchi.moviebooking.dto.AuthResponse;
import com.ruchi.moviebooking.dto.LoginRequest;
import com.ruchi.moviebooking.dto.RegisterRequest;
import com.ruchi.moviebooking.entity.User;
import com.ruchi.moviebooking.jwt.JwtUtil;
import com.ruchi.moviebooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // REGISTER
    public String register(RegisterRequest request) {

        if(userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already exists";
        }

        User user = new User();

        user.setName(request.getName());

        user.setEmail(request.getEmail());

        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        user.setRole("USER");

        userRepository.save(user);

        return "User Registered Successfully";
    }

    // LOGIN
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        boolean match = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if(!match) {
            throw new RuntimeException("Invalid Password");
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(
                user.getEmail()
        );

        return new AuthResponse(token);
    }
}