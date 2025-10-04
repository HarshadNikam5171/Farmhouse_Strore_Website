package com.example.SD_Farmhouse.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "farmhouse")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Farmhouse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String location;

    @Column(name = "price_per_day")
    private Double pricePerDay;

    private Boolean available = true;
}
