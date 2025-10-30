package com.apiiv.repository;

import com.apiiv.model.Inquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    
    List<Inquiry> findByStatusOrderByCreatedAtDesc(String status);
    
    List<Inquiry> findByTypeOrderByCreatedAtDesc(String type);
    
    @Query("SELECT i FROM Inquiry i ORDER BY i.createdAt DESC")
    List<Inquiry> findAllOrderByCreatedAtDesc();
    
    long countByStatus(String status);
}