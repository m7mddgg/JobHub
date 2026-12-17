package com.jobs.jobhub.service;

import com.jobs.jobhub.enums.ApplicationStatus;
import com.jobs.jobhub.model.Application;
import com.jobs.jobhub.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApplicationServiceImpl implements ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Override
    public Application applyApplication(Application application) {
        if (applicationRepository.existsByUserIdAndJobId(
                application.getUserId(), application.getJobId())) {
            throw new RuntimeException("You have already applied for this job");
        }
        application.setStatus(ApplicationStatus.PENDING);
        application.setAppliedAt(LocalDateTime.now());
        return applicationRepository.save(application);
    }

    @Override
    public List<Application> getAllApplicationsByUserId(int userId) {
        return applicationRepository.findByUserId(userId);
    }

    @Override
    public List<Application> getAllApplicationsByJobId(int jobId) {

        return applicationRepository.findByJobId(jobId);
    }

    @Override
    public Application patchApplication(int id, Application updates) {
        Application existingApplication = applicationRepository.findById(id).get();
        if (updates.getStatus() != null) {
            existingApplication.setStatus(updates.getStatus());
        }
        return applicationRepository.save(existingApplication);
    }

    @Override
    public Page<Application> findByUserId(int userId, int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return applicationRepository.findByUserId(userId, pageable);
    }

}
