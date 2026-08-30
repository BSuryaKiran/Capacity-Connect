package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.dto.LibraryResourceRequest;
import com.capacityconnect.backend.model.LibraryResource;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.service.LibraryService;
import com.capacityconnect.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/library")
public class LibraryController {

    private final LibraryService libraryService;
    private final UserService userService;

    public LibraryController(LibraryService libraryService, UserService userService) {
        this.libraryService = libraryService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<LibraryResource>>> getAllResources() {
        return ResponseEntity.ok(ApiResponse.ok("Trainer library resources retrieved", libraryService.getAllResources()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<LibraryResource>> addResource(@RequestBody LibraryResourceRequest request, @RequestParam(required = false) String trainerEmail) {
        User trainer = null;
        if (trainerEmail != null) {
            trainer = userService.getAllUsers().stream()
                    .filter(u -> u.getEmail().equalsIgnoreCase(trainerEmail))
                    .findFirst()
                    .orElse(null);
        }
        LibraryResource resource = libraryService.addResource(request, trainer);
        return ResponseEntity.ok(ApiResponse.ok("Resource uploaded to library successfully", resource));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteResource(@PathVariable Long id) {
        libraryService.deleteResource(id);
        return ResponseEntity.ok(ApiResponse.ok("Library resource deleted successfully", null));
    }
}
