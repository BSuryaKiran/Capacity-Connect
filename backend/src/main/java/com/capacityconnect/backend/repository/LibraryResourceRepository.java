package com.capacityconnect.backend.repository;

import com.capacityconnect.backend.model.LibraryResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LibraryResourceRepository extends JpaRepository<LibraryResource, Long> {
}
