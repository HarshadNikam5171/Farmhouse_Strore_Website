package com.example.SD_Farmhouse.serviceImpli;

import com.example.SD_Farmhouse.dto.BookingDTO;
import com.example.SD_Farmhouse.entity.Booking;
import com.example.SD_Farmhouse.entity.Farmhouse;
import com.example.SD_Farmhouse.entity.User;
import com.example.SD_Farmhouse.exception.ResourceNotFoundException;
import com.example.SD_Farmhouse.repository.BookingRepository;
import com.example.SD_Farmhouse.repository.FarmhouseRepository;
import com.example.SD_Farmhouse.repository.UserRepository;
import com.example.SD_Farmhouse.service.BookingService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final FarmhouseRepository farmhouseRepository;

    public BookingServiceImpl(BookingRepository bookingRepository,
                              UserRepository userRepository,
                              FarmhouseRepository farmhouseRepository) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.farmhouseRepository = farmhouseRepository;
    }

    @Override
    public BookingDTO createBooking(BookingDTO bookingDTO) {
        if (bookingDTO.getStartDate() == null || bookingDTO.getEndDate() == null ||
                bookingDTO.getEndDate().isBefore(bookingDTO.getStartDate())) {
            throw new IllegalArgumentException("Invalid booking dates. endDate must be same or after startDate.");
        }

        User user = userRepository.findById(bookingDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", bookingDTO.getUserId()));

        Farmhouse farmhouse = farmhouseRepository.findById(bookingDTO.getFarmhouseId())
                .orElseThrow(() -> new ResourceNotFoundException("Farmhouse", "id", bookingDTO.getFarmhouseId()));

        Booking booking = Booking.builder()
                .startDate(bookingDTO.getStartDate())
                .endDate(bookingDTO.getEndDate())
                .totalPrice(bookingDTO.getTotalPrice())
                .user(user)
                .farmhouse(farmhouse)
                .build();

        Booking saved = bookingRepository.save(booking);
        return mapToDTO(saved);
    }

    @Override
    public List<BookingDTO> getAllBookings() {
        return bookingRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public BookingDTO getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", id));
        return mapToDTO(booking);
    }

    @Override
    public BookingDTO updateBooking(Long id, BookingDTO bookingDTO) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", id));

        if (bookingDTO.getStartDate() == null || bookingDTO.getEndDate() == null ||
                bookingDTO.getEndDate().isBefore(bookingDTO.getStartDate())) {
            throw new IllegalArgumentException("Invalid booking dates. endDate must be same or after startDate.");
        }

        booking.setStartDate(bookingDTO.getStartDate());
        booking.setEndDate(bookingDTO.getEndDate());
        booking.setTotalPrice(bookingDTO.getTotalPrice());

        if (bookingDTO.getUserId() != null) {
            User user = userRepository.findById(bookingDTO.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", bookingDTO.getUserId()));
            booking.setUser(user);
        }

        if (bookingDTO.getFarmhouseId() != null) {
            Farmhouse farmhouse = farmhouseRepository.findById(bookingDTO.getFarmhouseId())
                    .orElseThrow(() -> new ResourceNotFoundException("Farmhouse", "id", bookingDTO.getFarmhouseId()));
            booking.setFarmhouse(farmhouse);
        }

        Booking updated = bookingRepository.save(booking);
        return mapToDTO(updated);
    }

    @Override
    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", id));
        bookingRepository.delete(booking);
    }

    private BookingDTO mapToDTO(Booking booking) {
        return BookingDTO.builder()
                .id(booking.getId())
                .userId(booking.getUser().getId())
                .farmhouseId(booking.getFarmhouse().getId())
                .startDate(booking.getStartDate())
                .endDate(booking.getEndDate())
                .totalPrice(booking.getTotalPrice())
                .build();
    }
}
