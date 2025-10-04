package com.example.SD_Farmhouse.service;

import com.example.SD_Farmhouse.dto.UserDTO;
import com.example.SD_Farmhouse.entity.User;

import java.util.List;

public interface UserService {
    User registerUser(User user);
    List<User> getAllUsers();
    User getUserById(Long id);
    UserDTO updateUser(Long id, UserDTO dto);
    void deleteUser(Long id);
}
