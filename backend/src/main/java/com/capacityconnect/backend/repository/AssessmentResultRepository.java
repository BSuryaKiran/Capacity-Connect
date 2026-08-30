package com.capacityconnect.backend.repository;

import com.capacityconnect.backend.model.AssessmentResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssessmentResultRepository extends JpaRepository<AssessmentResult, Long> {
    List<AssessmentResult> findByLearnerEmailIgnoreCase(String learnerEmail);
    List<AssessmentResult> findByTrainerEmailIgnoreCase(String trainerEmail);
}
