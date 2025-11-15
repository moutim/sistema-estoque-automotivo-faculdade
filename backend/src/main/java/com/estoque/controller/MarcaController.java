package com.estoque.controller;

import com.estoque.dto.MarcaRequestDTO;
import com.estoque.dto.MarcaResponseDTO;
import com.estoque.service.MarcaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marcas")
@RequiredArgsConstructor
public class MarcaController {

    private final MarcaService marcaService;

    @GetMapping
    public ResponseEntity<List<MarcaResponseDTO>> getAllMarcas() {
        List<MarcaResponseDTO> marcas = marcaService.findAll();
        return ResponseEntity.ok(marcas);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MarcaResponseDTO> getMarcaById(@PathVariable Long id) {
        MarcaResponseDTO marca = marcaService.findById(id);
        return ResponseEntity.ok(marca);
    }

    @PostMapping
    public ResponseEntity<MarcaResponseDTO> createMarca(@Valid @RequestBody MarcaRequestDTO requestDTO) {
        MarcaResponseDTO marca = marcaService.create(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(marca);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MarcaResponseDTO> updateMarca(
            @PathVariable Long id,
            @Valid @RequestBody MarcaRequestDTO requestDTO) {
        MarcaResponseDTO marca = marcaService.update(id, requestDTO);
        return ResponseEntity.ok(marca);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMarca(@PathVariable Long id) {
        marcaService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
