package com.jobs.jobhub.controller;

import com.jobs.jobhub.model.Application;
import com.jobs.jobhub.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping
    public Application applyForJob(@RequestBody Application application) {
        return applicationService.applyApplication(application);
    }

    @GetMapping("/user/{userId}")
    public List<Application> getApplications(@PathVariable int userId) {
        return applicationService.getAllApplicationsByUserId(userId);
    }

    @GetMapping("/job/{jobId}")
    public List<Application> getApplicationByJobId(@PathVariable int jobId) {
        return applicationService.getAllApplicationsByJobId(jobId);
    }

    @PatchMapping("/{id}")
    public Application patchApplication(@PathVariable int id, @RequestBody Application application) {
        return applicationService.patchApplication(id, application);
    }

    @GetMapping("/user/{userId}/page")
    public Page<Application> getApplicationsByUserId(@PathVariable int userId,
                                                     @RequestParam(defaultValue = "0") int pageNumber,
                                                     @RequestParam(defaultValue = "5") int pageSize) {
        return applicationService.findByUserId(userId, pageNumber, pageSize);

    }
}
