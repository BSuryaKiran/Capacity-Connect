package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.dto.AuthResponse;
import com.capacityconnect.backend.dto.LoginRequest;
import com.capacityconnect.backend.dto.RegisterRequest;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = userService.authenticate(request);
        if (!response.isSuccess()) {
            return ResponseEntity.badRequest().body(response);
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = userService.register(request);
        if (!response.isSuccess()) {
            return ResponseEntity.badRequest().body(response);
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<User>> getCurrentUser(@RequestParam String email) {
        return userService.getAllUsers().stream()
                .filter(u -> u.getEmail().equalsIgnoreCase(email))
                .findFirst()
                .map(user -> ResponseEntity.ok(ApiResponse.ok("User session retrieved", user)))
                .orElseGet(() -> ResponseEntity.badRequest().body(ApiResponse.error("User not found")));
    }
}
