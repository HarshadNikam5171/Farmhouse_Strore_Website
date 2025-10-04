package com.example.SD_Farmhouse.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingDTO {
    private Long id;
    private Long userId;
    private Long farmhouseId;
    private LocalDate startDate;
    private LocalDate endDate;

    // Change Object → Double
    private Double totalPrice;
}
