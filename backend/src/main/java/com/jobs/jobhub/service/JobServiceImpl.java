package com.jobs.jobhub.service;

import com.jobs.jobhub.model.Job;
import com.jobs.jobhub.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobServiceImpl implements JobService {

    @Autowired
    private JobRepository jobRepository;


    @Override
    public Job createJob(Job job) {
        return jobRepository.save(job);
    }

    @Override
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @Override
    public Job updateJob(int id, Job updatedJob) {
        Job existingJob = jobRepository.findById(id).get();
        existingJob.setTitle(updatedJob.getTitle());
        existingJob.setCompany(updatedJob.getCompany());
        existingJob.setDescription(updatedJob.getDescription());
        existingJob.setRequiredSkills(updatedJob.getRequiredSkills());
        existingJob.setSalary(updatedJob.getSalary());
        existingJob.setLocation(updatedJob.getLocation());
        existingJob.setJobType(updatedJob.getJobType());

        return jobRepository.save(existingJob);
    }

    @Override
    public Job patchJob(int id, Job updates) {
        Job existingJob = jobRepository.findById(id).get();
        if (updates.getTitle() != null) {
            existingJob.setTitle(updates.getTitle());
        }

        if (updates.getCompany() != null) {
            existingJob.setCompany(updates.getCompany());
        }

        if (updates.getDescription() != null) {
            existingJob.setDescription(updates.getDescription());
        }

        if (updates.getRequiredSkills() != null) {
            existingJob.setRequiredSkills(updates.getRequiredSkills());
        }

        if (updates.getSalary() != null) {
            existingJob.setSalary(updates.getSalary());
        }

        if (updates.getLocation() != null) {
            existingJob.setLocation(updates.getLocation());
        }

        if (updates.getJobType() != null) {
            existingJob.setJobType(updates.getJobType());
        }

        return jobRepository.save(existingJob);
    }

    @Override
    public void deleteJob(int id) {
        Job job = jobRepository.findById(id).get();
        jobRepository.delete(job);
    }
}
