package com.estoque.dto;

import com.estoque.model.Veiculo.StatusVeiculo;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VeiculoResponseDTO {

    private Long id;
    private String modelo;
    private Long marcaId;
    private String marca;  // Nome da marca para exibição no frontend
    private Integer anoFabricacao;
    private String cor;
    private BigDecimal preco;
    private Integer quilometragem;
    private StatusVeiculo status;
}
