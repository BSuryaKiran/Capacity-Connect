package com.capacityconnect.backend.service;

import com.capacityconnect.backend.dto.LoginRequest;
import com.capacityconnect.backend.dto.RegisterRequest;
import com.capacityconnect.backend.dto.AuthResponse;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public AuthResponse authenticate(LoginRequest loginRequest) {
        String email = loginRequest.getEmail().trim().toLowerCase();
        String role = loginRequest.getRole().trim();

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return new AuthResponse(false, "No " + role + " account found with that email.", null, null);
        }

        User user = userOpt.get();
        if (!user.getPassword().equals(loginRequest.getPassword())) {
            return new AuthResponse(false, "Incorrect password for this account.", null, null);
        }

        if (!user.getRole().equalsIgnoreCase(role)) {
            return new AuthResponse(false, "Role mismatch for account. Registered as " + user.getRole(), null, null);
        }

        String mockJwtToken = "Bearer " + UUID.randomUUID().toString();
        return new AuthResponse(true, "Login successful", mockJwtToken, user);
    }

    public AuthResponse register(RegisterRequest registerRequest) {
        String email = registerRequest.getEmail().trim().toLowerCase();
        String role = registerRequest.getRole() != null ? registerRequest.getRole().trim() : "Learner";

        if (role.equalsIgnoreCase("Admin")) {
            return new AuthResponse(false, "Administrator accounts cannot be created via public sign up.", null, null);
        }

        if (userRepository.existsByEmail(email)) {
            return new AuthResponse(false, "An account with this email address already exists.", null, null);
        }

        User newUser = new User(
                registerRequest.getName().trim(),
                email,
                registerRequest.getPassword(),
                role.equalsIgnoreCase("Trainer") ? "Trainer" : "Learner",
                registerRequest.getDepartment() != null ? registerRequest.getDepartment().trim() : "Public Administration",
                "Capacity Connect Portal",
                "Active",
                false,
                true
        );

        newUser.setQualifications(registerRequest.getQualifications());
        newUser.setWorkExperience(registerRequest.getWorkExperience());
        newUser.setInterests(registerRequest.getInterests());
        newUser.setSubtitle(role.equalsIgnoreCase("Trainer")
                ? "Manage your custom courses, monitor cohorts, and evaluate assignments."
                : "Explore courses published by your trainers to build your skills.");

        User savedUser = userRepository.save(newUser);
        String mockToken = "Bearer " + UUID.randomUUID().toString();

        return new AuthResponse(true, "Registration successful", mockToken, savedUser);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public User approveUser(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatus("Active");
        return userRepository.save(user);
    }

    public User updateUserRole(Long id, String newRole) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setRole(newRole);
        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
