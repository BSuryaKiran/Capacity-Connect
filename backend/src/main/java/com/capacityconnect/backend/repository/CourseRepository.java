package com.capacityconnect.backend.repository;

import com.capacityconnect.backend.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByIsTrainerAdded(Boolean isTrainerAdded);
    List<Course> findByTrainerEmail(String trainerEmail);
}
