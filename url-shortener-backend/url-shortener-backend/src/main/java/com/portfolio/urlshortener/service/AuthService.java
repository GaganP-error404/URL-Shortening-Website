package com.portfolio.urlshortener.service;

import com.portfolio.urlshortener.dto.AuthResponse;
import com.portfolio.urlshortener.dto.LoginRequest;
import com.portfolio.urlshortener.dto.RegisterRequest;
import com.portfolio.urlshortener.entity.User;
import com.portfolio.urlshortener.exception.BadRequestException;
import com.portfolio.urlshortener.repository.UserRepository;
import com.portfolio.urlshortener.security.JwtService;
import com.portfolio.urlshortener.security.UserPrincipal;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("Email is already registered");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        User saved = userRepository.save(user);

        String token = jwtService.generateToken(UserPrincipal.from(saved));
        return new AuthResponse(token, saved.getId(), saved.getName(), saved.getEmail());
    }

    public AuthResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword())
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("User account was not found"));
        String token = jwtService.generateToken(UserPrincipal.from(user));
        return new AuthResponse(token, user.getId(), user.getName(), user.getEmail());
    }
}
