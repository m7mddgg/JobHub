package com.jobs.jobhub.service;

import com.jobs.jobhub.model.Application;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ApplicationService {
    Application applyApplication(Application application);

    List<Application> getAllApplicationsByUserId(int userId);

    List<Application> getAllApplicationsByJobId(int jobId);

    Application patchApplication(int id, Application updates);

    Page<Application> findByUserId(int userId, int pageNumber, int pageSize);
}
