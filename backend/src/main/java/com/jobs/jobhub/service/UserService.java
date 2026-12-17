package com.jobs.jobhub.service;

import com.jobs.jobhub.model.User;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface UserService {
    User createUser(User user);

    User getUserById(int id);

    User updateUser(int id, User updatedUser);

    User uploadCv(int id, MultipartFile file) throws IOException;

    Resource downloadCv(int id) throws IOException;
}
