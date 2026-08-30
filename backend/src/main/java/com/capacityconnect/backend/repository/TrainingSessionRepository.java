package com.capacityconnect.backend.repository;

import com.capacityconnect.backend.model.TrainingSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TrainingSessionRepository extends JpaRepository<TrainingSession, Long> {
    List<TrainingSession> findByIsTrainerAdded(Boolean isTrainerAdded);
    List<TrainingSession> findByTrainerEmail(String trainerEmail);
}
