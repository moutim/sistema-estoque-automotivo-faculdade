package com.estoque.service;

import com.estoque.dto.MarcaRequestDTO;
import com.estoque.dto.MarcaResponseDTO;
import com.estoque.exception.ResourceNotFoundException;
import com.estoque.exception.BusinessException;
import com.estoque.model.Marca;
import com.estoque.repository.MarcaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MarcaService {

    private final MarcaRepository marcaRepository;

    @Transactional(readOnly = true)
    public List<MarcaResponseDTO> findAll() {
        return marcaRepository.findAll().stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public MarcaResponseDTO findById(Long id) {
        Marca marca = marcaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marca não encontrada com ID: " + id));
        return toResponseDTO(marca);
    }

    @Transactional
    public MarcaResponseDTO create(MarcaRequestDTO requestDTO) {
        if (marcaRepository.existsByNome(requestDTO.getNome())) {
            throw new BusinessException("Já existe uma marca com este nome");
        }

        Marca marca = new Marca();
        marca.setNome(requestDTO.getNome());

        Marca savedMarca = marcaRepository.save(marca);
        return toResponseDTO(savedMarca);
    }

    @Transactional
    public MarcaResponseDTO update(Long id, MarcaRequestDTO requestDTO) {
        Marca marca = marcaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marca não encontrada com ID: " + id));

        if (!marca.getNome().equals(requestDTO.getNome()) && 
            marcaRepository.existsByNome(requestDTO.getNome())) {
            throw new BusinessException("Já existe uma marca com este nome");
        }

        marca.setNome(requestDTO.getNome());
        Marca updatedMarca = marcaRepository.save(marca);
        return toResponseDTO(updatedMarca);
    }

    @Transactional
    public void delete(Long id) {
        Marca marca = marcaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marca não encontrada com ID: " + id));

        if (marca.getVeiculos() != null && !marca.getVeiculos().isEmpty()) {
            throw new BusinessException("Não é possível excluir marca com veículos cadastrados");
        }

        marcaRepository.delete(marca);
    }

    private MarcaResponseDTO toResponseDTO(Marca marca) {
        return new MarcaResponseDTO(marca.getId(), marca.getNome());
    }
}
