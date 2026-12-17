package com.jobs.jobhub.repository;

import com.jobs.jobhub.model.Application;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Integer> {
    List<Application> findByUserId(int userId);

    List<Application> findByJobId(int jobId);

    boolean existsByUserIdAndJobId(int userId, int jobId);

    Page<Application> findByUserId(int userId, Pageable pageable);
}
