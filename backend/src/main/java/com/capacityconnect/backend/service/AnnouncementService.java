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
        String title = request.getTitle() != null && !request.getTitle().trim().isEmpty()
                ? request.getTitle().trim() : "Portal Announcement";
        String content = request.getContent() != null && !request.getContent().trim().isEmpty()
                ? request.getContent().trim() : title;
        String priority = request.getPriority() != null ? request.getPriority() : "Medium";
        String author = request.getAuthor() != null ? request.getAuthor() : "Platform Administrator";

        Announcement announcement = new Announcement(title, content, priority, dateStr, author);
        return announcementRepository.save(announcement);
    }

    public void deleteAnnouncement(Long id) {
        announcementRepository.deleteById(id);
    }
}
