package com.example.SD_Farmhouse.controller;

import com.example.SD_Farmhouse.dto.FarmhouseDTO;
import com.example.SD_Farmhouse.entity.Farmhouse;
import com.example.SD_Farmhouse.service.FarmhouseService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/farmhouses")
public class FarmhouseController {

    private final FarmhouseService farmhouseService;

    public FarmhouseController(FarmhouseService farmhouseService) {
        this.farmhouseService = farmhouseService;
    }

    @PostMapping
    public ResponseEntity<FarmhouseDTO> addFarmhouse(@RequestBody FarmhouseDTO dto) {
        Farmhouse farmhouse = Farmhouse.builder()
                .name(dto.getName())
                .location(dto.getLocation())
                .pricePerDay(dto.getPricePerDay())
                .available(dto.getAvailable() == null ? true : dto.getAvailable())
                .build();

        Farmhouse saved = farmhouseService.addFarmhouse(farmhouse);
        FarmhouseDTO resp = toDto(saved);
        return ResponseEntity.ok(resp);
    }

    @GetMapping
    public ResponseEntity<List<FarmhouseDTO>> getAll() {
        List<FarmhouseDTO> list = farmhouseService.getAllFarmhouses()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(list);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FarmhouseDTO> updateFarmhouse(
            @PathVariable Long id,
            @RequestBody FarmhouseDTO farmhouseDTO) {
        return farmhouseService.updateFarmhouseById(id , farmhouseDTO);
    }


    @GetMapping("/{id}")
    public ResponseEntity<FarmhouseDTO> getById(@PathVariable Long id) {
        Farmhouse fh = farmhouseService.getFarmhouseById(id);
        return ResponseEntity.ok(toDto(fh));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        farmhouseService.deleteFarmhouse(id);
        return ResponseEntity.noContent().build();
    }

//    @DeleteMapping("/{id}")
//    public ResponseEntity<?> deleteFarmhouse(@PathVariable Long id) {
//        try {
//            farmhouseService.deleteFarmhouse(id);
//            return ResponseEntity.ok().build();
//        } catch (RuntimeException e) {
//            return ResponseEntity
//                    .status(HttpStatus.BAD_REQUEST)
//                    .body(e.getMessage());  // Send proper error message to frontend
//        }
//    }





    private FarmhouseDTO toDto(Farmhouse f) {
        return FarmhouseDTO.builder()
                .id(f.getId())
                .name(f.getName())
                .location(f.getLocation())
                .pricePerDay(f.getPricePerDay())
                .available(f.getAvailable())
                .build();
    }
}
