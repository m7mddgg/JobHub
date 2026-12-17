package com.jobs.jobhub.model;

import com.jobs.jobhub.enums.JobType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.Nationalized;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "jobs")
@Setter
@Getter
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Nationalized
    @Column(name = "title", nullable = false, length = 150)
    private String title;

    @Nationalized
    @Column(name = "company", nullable = false, length = 150)
    private String company;

    @Nationalized
    @Column(name = "description", nullable = false, length = 2000)
    private String description;

    @Nationalized
    @Column(name = "required_skills", length = 500)
    private String requiredSkills;

    @Column(name = "salary", precision = 12, scale = 2)
    private BigDecimal salary;

    @Nationalized
    @Column(name = "location", length = 150)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(name = "job_type", nullable = false, length = 20)
    private JobType jobType;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();


}
