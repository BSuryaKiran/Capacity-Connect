package com.capacityconnect.backend.repository;

import com.capacityconnect.backend.model.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {
    List<Assessment> findByIsTrainerAdded(Boolean isTrainerAdded);
    List<Assessment> findByTrainerEmail(String trainerEmail);
}
