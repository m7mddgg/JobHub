package com.jobs.jobhub.service;

import com.jobs.jobhub.model.Job;

import java.util.List;

public interface JobService {
    Job createJob(Job job);

    List<Job> getAllJobs();

    Job updateJob(int id, Job updatetedJob);

    Job patchJob(int id, Job updatetedJob);

    void deleteJob(int id);
}
