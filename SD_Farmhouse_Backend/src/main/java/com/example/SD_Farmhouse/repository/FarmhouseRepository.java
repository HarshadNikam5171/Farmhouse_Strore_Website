package com.example.SD_Farmhouse.repository;

import com.example.SD_Farmhouse.dto.FarmhouseDTO;
import com.example.SD_Farmhouse.entity.Farmhouse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FarmhouseRepository extends JpaRepository<Farmhouse, Long> {
}
