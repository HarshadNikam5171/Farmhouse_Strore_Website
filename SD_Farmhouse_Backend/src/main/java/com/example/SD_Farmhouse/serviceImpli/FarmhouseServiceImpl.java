package com.example.SD_Farmhouse.serviceImpli;

import com.example.SD_Farmhouse.dto.FarmhouseDTO;
import com.example.SD_Farmhouse.entity.Farmhouse;
import com.example.SD_Farmhouse.exception.ResourceNotFoundException;
import com.example.SD_Farmhouse.repository.FarmhouseRepository;
import com.example.SD_Farmhouse.service.FarmhouseService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FarmhouseServiceImpl implements FarmhouseService {

    private final FarmhouseRepository farmhouseRepository;
    private final ModelMapper modelMapper;

    @Override
    public Farmhouse addFarmhouse(Farmhouse farmhouse) {
        return farmhouseRepository.save(farmhouse);
    }

    @Override
    public List<Farmhouse> getAllFarmhouses() {
        return farmhouseRepository.findAll();
    }

    @Override
    public Farmhouse getFarmhouseById(Long id) {
        return farmhouseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Farmhouse", "id", id));
    }

    @Override
    public void deleteFarmhouse(Long id) {
        Farmhouse farmhouse = getFarmhouseById(id);
        farmhouseRepository.delete(farmhouse);
    }

    @Override
    public ResponseEntity<FarmhouseDTO> updateFarmhouseById(Long id, FarmhouseDTO farmhouseDTO) {
        Farmhouse farmhouse = farmhouseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Farmhouse", "id", id));

        // update fields
        farmhouse.setName(farmhouseDTO.getName());
        farmhouse.setLocation(farmhouseDTO.getLocation());
        farmhouse.setPricePerDay(farmhouseDTO.getPricePerDay());

        // save entity (Farmhouse only!)
        Farmhouse updatedFarmhouse = farmhouseRepository.save(farmhouse);

        // convert saved entity back to DTO
        FarmhouseDTO responseDTO = modelMapper.map(updatedFarmhouse, FarmhouseDTO.class);

        // return ResponseEntity with DTO
        return ResponseEntity.ok(responseDTO);
    }

}
