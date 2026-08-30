package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.AnnouncementRequest;
import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.model.Announcement;
import com.capacityconnect.backend.service.AnnouncementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/announcements")
public class AnnouncementController {

    private final AnnouncementService announcementService;

    public AnnouncementController(AnnouncementService announcementService) {
        this.announcementService = announcementService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Announcement>>> getAnnouncements() {
        return ResponseEntity.ok(ApiResponse.ok("Announcements retrieved", announcementService.getAllAnnouncements()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Announcement>> publishAnnouncement(@RequestBody AnnouncementRequest request) {
        Announcement published = announcementService.publishAnnouncement(request);
        return ResponseEntity.ok(ApiResponse.ok("Announcement published successfully", published));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAnnouncement(@PathVariable Long id) {
        announcementService.deleteAnnouncement(id);
        return ResponseEntity.ok(ApiResponse.ok("Announcement deleted successfully", null));
    }
}
