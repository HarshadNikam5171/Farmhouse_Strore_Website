package com.example.SD_Farmhouse.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.SD_Farmhouse.entity.Booking;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    boolean existsByFarmhouseId(Long farmhouseId);
    List<Booking> findByFarmhouseId(Long farmhouseId);
}


//import com.example.SD_Farmhouse.entity.Booking;
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.stereotype.Repository;
//
//import java.time.LocalDate;
//import java.util.List;
//
//@Repository
//public interface BookingRepository extends JpaRepository<Booking, Long> {
//    // Finds bookings for a farmhouse that overlap the given date range
//    List<Booking> findByFarmhouse_IdAndEndDateGreaterThanEqualAndStartDateLessThanEqual(
//            Long farmhouseId, LocalDate startDate, LocalDate endDate);
//
//    boolean existsByFarmhouseId(Long id);
//}
