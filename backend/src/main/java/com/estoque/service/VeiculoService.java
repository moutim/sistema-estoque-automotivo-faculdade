package com.estoque.service;

import com.estoque.dto.VeiculoRequestDTO;
import com.estoque.dto.VeiculoResponseDTO;
import com.estoque.exception.ResourceNotFoundException;
import com.estoque.model.Marca;
import com.estoque.model.Veiculo;
import com.estoque.repository.MarcaRepository;
import com.estoque.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VeiculoService {

    private final VeiculoRepository veiculoRepository;
    private final MarcaRepository marcaRepository;

    @Transactional(readOnly = true)
    public List<VeiculoResponseDTO> findAll() {
        return veiculoRepository.findAll().stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public VeiculoResponseDTO findById(Long id) {
        Veiculo veiculo = veiculoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Veículo não encontrado com ID: " + id));
        return toResponseDTO(veiculo);
    }

    @Transactional
    public VeiculoResponseDTO create(VeiculoRequestDTO requestDTO) {
        Marca marca = marcaRepository.findById(requestDTO.getMarcaId())
                .orElseThrow(() -> new ResourceNotFoundException("Marca não encontrada com ID: " + requestDTO.getMarcaId()));

        Veiculo veiculo = new Veiculo();
        veiculo.setModelo(requestDTO.getModelo());
        veiculo.setMarca(marca);
        veiculo.setAnoFabricacao(requestDTO.getAnoFabricacao());
        veiculo.setCor(requestDTO.getCor());
        veiculo.setPreco(requestDTO.getPreco());
        veiculo.setQuilometragem(requestDTO.getQuilometragem());
        veiculo.setStatus(requestDTO.getStatus());

        Veiculo savedVeiculo = veiculoRepository.save(veiculo);
        return toResponseDTO(savedVeiculo);
    }

    @Transactional
    public VeiculoResponseDTO update(Long id, VeiculoRequestDTO requestDTO) {
        Veiculo veiculo = veiculoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Veículo não encontrado com ID: " + id));

        Marca marca = marcaRepository.findById(requestDTO.getMarcaId())
                .orElseThrow(() -> new ResourceNotFoundException("Marca não encontrada com ID: " + requestDTO.getMarcaId()));

        veiculo.setModelo(requestDTO.getModelo());
        veiculo.setMarca(marca);
        veiculo.setAnoFabricacao(requestDTO.getAnoFabricacao());
        veiculo.setCor(requestDTO.getCor());
        veiculo.setPreco(requestDTO.getPreco());
        veiculo.setQuilometragem(requestDTO.getQuilometragem());
        veiculo.setStatus(requestDTO.getStatus());

        Veiculo updatedVeiculo = veiculoRepository.save(veiculo);
        return toResponseDTO(updatedVeiculo);
    }

    @Transactional
    public void delete(Long id) {
        Veiculo veiculo = veiculoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Veículo não encontrado com ID: " + id));
        veiculoRepository.delete(veiculo);
    }

    private VeiculoResponseDTO toResponseDTO(Veiculo veiculo) {
        VeiculoResponseDTO dto = new VeiculoResponseDTO();
        dto.setId(veiculo.getId());
        dto.setModelo(veiculo.getModelo());
        dto.setMarcaId(veiculo.getMarca().getId());
        dto.setMarca(veiculo.getMarca().getNome());
        dto.setAnoFabricacao(veiculo.getAnoFabricacao());
        dto.setCor(veiculo.getCor());
        dto.setPreco(veiculo.getPreco());
        dto.setQuilometragem(veiculo.getQuilometragem());
        dto.setStatus(veiculo.getStatus());
        return dto;
    }
}
