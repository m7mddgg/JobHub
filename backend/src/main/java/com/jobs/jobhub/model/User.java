package com.jobs.jobhub.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.jobs.jobhub.enums.Role;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.Nationalized;

@Entity
@Table(name = "users")
@Setter
@Getter
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Nationalized
    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Nationalized
    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Nationalized
    @Column(name = "email", nullable = false, length = 255)
    private String email;

    @Nationalized
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Column(name = "password", nullable = false, length = 255)
    private String password;

    @Nationalized
    @Column(name = "phone", length = 20)
    private String phone;

    @Nationalized
    @Column(name = "specialization", length = 150)
    private String specialization;

    @Nationalized
    @Column(name = "skills", length = 500)
    private String skills;

    @Nationalized
    @Column(name = "experience", length = 1000)
    private String experience;

    @Nationalized
    @Column(name = "cv_path", length = 500)
    private String cvPath;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", length = 20)
    private Role role = Role.USER;
}


























