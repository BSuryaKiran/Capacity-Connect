package com.capacityconnect.backend.service;

import com.capacityconnect.backend.dto.TrainingRequest;
import com.capacityconnect.backend.model.TrainingSession;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.repository.TrainingSessionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainingService {

    private final TrainingSessionRepository trainingRepository;

    public TrainingService(TrainingSessionRepository trainingRepository) {
        this.trainingRepository = trainingRepository;
    }

    public List<TrainingSession> getAllTrainings() {
        return trainingRepository.findAll();
    }

    public TrainingSession getTrainingById(Long id) {
        return trainingRepository.findById(id).orElseThrow(() -> new RuntimeException("Training session not found"));
    }

    public TrainingSession scheduleTraining(TrainingRequest request, User trainer) {
        TrainingSession session = new TrainingSession(
                request.getTitle().trim(),
                request.getDate(),
                request.getTime() != null ? request.getTime() : "10:00 AM - 12:00 PM",
                request.getMode() != null ? request.getMode() : "Online (MS Teams)",
                request.getLocation() != null ? request.getLocation() : "Virtual Room 1",
                request.getMaxParticipants() != null ? request.getMaxParticipants() : 30,
                trainer != null ? trainer.getName() : "Lead Trainer",
                trainer != null ? trainer.getEmail() : "trainer@capacityconnect.gov.in",
                request.getAgenda() != null ? request.getAgenda() : "Interactive workshop session.",
                true
        );
        return trainingRepository.save(session);
    }

    public TrainingSession registerAttendee(Long id) {
        TrainingSession session = getTrainingById(id);
        session.setParticipants((session.getParticipants() != null ? session.getParticipants() : 0) + 1);
        return trainingRepository.save(session);
    }

    public void deleteTraining(Long id) {
        trainingRepository.deleteById(id);
    }
}
