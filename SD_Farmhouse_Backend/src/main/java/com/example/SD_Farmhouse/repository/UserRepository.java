package com.example.SD_Farmhouse.repository;

import com.example.SD_Farmhouse.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
}
