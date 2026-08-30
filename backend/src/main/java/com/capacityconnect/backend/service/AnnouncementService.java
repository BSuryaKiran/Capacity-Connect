package com.capacityconnect.backend.service;

import com.capacityconnect.backend.dto.AnnouncementRequest;
import com.capacityconnect.backend.model.Announcement;
import com.capacityconnect.backend.repository.AnnouncementRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;

    public AnnouncementService(AnnouncementRepository announcementRepository) {
        this.announcementRepository = announcementRepository;
    }

    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAllByOrderByIdDesc();
    }

    public Announcement publishAnnouncement(AnnouncementRequest request) {
        String dateStr = LocalDate.now().format(DateTimeFormatter.ofPattern("MMMM dd, yyyy"));
        Announcement announcement = new Announcement(
                request.getTitle().trim(),
                request.getContent().trim(),
                request.getPriority() != null ? request.getPriority() : "Medium",
                dateStr,
                request.getAuthor() != null ? request.getAuthor() : "Platform Administrator"
        );
        return announcementRepository.save(announcement);
    }
}
