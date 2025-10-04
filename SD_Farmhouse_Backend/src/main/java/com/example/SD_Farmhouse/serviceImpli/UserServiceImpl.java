package com.example.SD_Farmhouse.serviceImpli;

import com.example.SD_Farmhouse.dto.UserDTO;
import com.example.SD_Farmhouse.entity.User;
import com.example.SD_Farmhouse.exception.ResourceNotFoundException;
import com.example.SD_Farmhouse.repository.UserRepository;
import com.example.SD_Farmhouse.service.UserService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public User registerUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
    }

    @Override
    public UserDTO updateUser(Long id, UserDTO dto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));

        if(dto.getFullName() != null) user.setFullName(dto.getFullName());
        if(dto.getEmail() != null) user.setEmail(dto.getEmail());
        if(dto.getPhone() != null) user.setPhone(dto.getPhone());

        User updated = userRepository.save(user);
        return UserDTO.builder()
                .id(updated.getId())
                .fullName(updated.getFullName())
                .email(updated.getEmail())
                .phone(updated.getPhone())
                .build();
    }

    @Override
    public void deleteUser(Long id) {
        User user = getUserById(id);
        userRepository.delete(user);
    }
}
