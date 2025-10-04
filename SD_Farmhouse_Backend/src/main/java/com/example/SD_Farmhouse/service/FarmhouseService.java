package com.example.SD_Farmhouse.service;

//import com.example.SD_Farmhouse.repository.BookingRepository;
//import com.example.SD_Farmhouse.repository.FarmhouseRepository;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//@Service
//public class FarmhouseService {
//
//    private final FarmhouseRepository farmhouseRepository;
//    private final BookingRepository bookingRepository;
//
//    public FarmhouseService(FarmhouseRepository farmhouseRepository, BookingRepository bookingRepository) {
//        this.farmhouseRepository = farmhouseRepository;
//        this.bookingRepository = bookingRepository;
//    }
//
//    @Transactional
//    public void deleteFarmhouse(Long id) {
//        // Check if farmhouse has bookings
//        if (bookingRepository.existsByFarmhouseId(id)) {
//            throw new RuntimeException("Cannot delete: Farmhouse has bookings!");
//        }
//        farmhouseRepository.deleteById(id);
//    }
//}


import com.example.SD_Farmhouse.dto.FarmhouseDTO;
import com.example.SD_Farmhouse.entity.Farmhouse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface FarmhouseService {
    Farmhouse addFarmhouse(Farmhouse farmhouse);
    List<Farmhouse> getAllFarmhouses();
    Farmhouse getFarmhouseById(Long id);
    void deleteFarmhouse(Long id);

    ResponseEntity<FarmhouseDTO> updateFarmhouseById(Long id, FarmhouseDTO farmhouseDTO);
}
