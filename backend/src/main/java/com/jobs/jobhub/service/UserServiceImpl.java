package com.jobs.jobhub.service;

import com.jobs.jobhub.enums.Role;
import com.jobs.jobhub.model.User;
import com.jobs.jobhub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public User createUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(Role.USER);
        return userRepository.save(user);
    }

    @Override
    public User getUserById(int id) {
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public User updateUser(int id, User updatedUser) {
        User existingUser = userRepository.findById(id).get();
        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setPhone(updatedUser.getPhone());
        existingUser.setSpecialization(updatedUser.getSpecialization());
        existingUser.setSkills(updatedUser.getSkills());
        existingUser.setExperience(updatedUser.getExperience());

        return userRepository.save(existingUser);
    }

    @Override
    public User uploadCv(int id, MultipartFile file) throws IOException {
        User existingUser = userRepository.findById(id).get();

        if (file.isEmpty()) {
            throw new IllegalArgumentException("Please select a file");
        }

        String originalFilename = file.getOriginalFilename();

        if (originalFilename == null ||
                !originalFilename.toLowerCase().endsWith(".pdf")) {
            throw new IllegalArgumentException("Only PDF files are allowed");
        }

        Path uploadDirectory = Paths.get("uploads", "cv");

        Files.createDirectories(uploadDirectory);

        String fileName = UUID.randomUUID() + ".pdf";

        Path filePath = uploadDirectory.resolve(fileName);

        Files.copy(
                file.getInputStream(),
                filePath,
                StandardCopyOption.REPLACE_EXISTING
        );

        existingUser.setCvPath(filePath.toString());

        return userRepository.save(existingUser);
    }

    @Override
    public Resource downloadCv(int id) throws IOException {
        User existingUser = userRepository.findById(id).get();

        if (existingUser.getCvPath() == null) {
            throw new IllegalArgumentException("CV not found");
        }
        Path filePath = Paths.get(existingUser.getCvPath());
        if (!Files.exists(filePath)) {
            throw new IllegalArgumentException("CV file does not exist");
        }

        return new UrlResource(filePath.toUri());
    }
}
