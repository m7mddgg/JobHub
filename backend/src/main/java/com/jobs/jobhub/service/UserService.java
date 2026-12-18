package com.jobs.jobhub.service;

import com.jobs.jobhub.model.User;


public interface UserService {
    User createUser(User user);

    User getUserById(int id);

    User updateUser(int id, User updatedUser);

}
