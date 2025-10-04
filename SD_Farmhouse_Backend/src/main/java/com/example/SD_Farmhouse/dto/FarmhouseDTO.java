package com.example.SD_Farmhouse.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FarmhouseDTO {
    private Long id;
    private String name;
    private String location;
    private Double pricePerDay;
    private Boolean available;
}
