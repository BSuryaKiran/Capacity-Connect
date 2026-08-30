package com.capacityconnect.backend.service;

import com.capacityconnect.backend.dto.LibraryResourceRequest;
import com.capacityconnect.backend.model.LibraryResource;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.repository.LibraryResourceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LibraryService {

    private final LibraryResourceRepository libraryRepository;

    public LibraryService(LibraryResourceRepository libraryRepository) {
        this.libraryRepository = libraryRepository;
    }

    public List<LibraryResource> getAllResources() {
        return libraryRepository.findAll();
    }

    public LibraryResource addResource(LibraryResourceRequest request, User trainer) {
        LibraryResource resource = new LibraryResource(
                request.getTitle().trim(),
                request.getType() != null ? request.getType() : "Recorded Lecture",
                request.getFormat() != null ? request.getFormat() : "Video (MP4)",
                request.getCourse() != null ? request.getCourse() : "Core Skills",
                trainer != null ? trainer.getName() : "Lead Trainer",
                "Just now",
                request.getUrl() != null ? request.getUrl() : "https://capacityconnect.gov.in/resources/sample.pdf",
                request.getDescription() != null ? request.getDescription().trim() : "Instructional reference material."
        );
        return libraryRepository.save(resource);
    }

    public void deleteResource(Long id) {
        libraryRepository.deleteById(id);
    }
}
