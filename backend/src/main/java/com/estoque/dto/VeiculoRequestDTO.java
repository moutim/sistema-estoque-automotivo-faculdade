package com.estoque.dto;

import com.estoque.model.Veiculo.StatusVeiculo;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VeiculoRequestDTO {

    @NotBlank(message = "Modelo é obrigatório")
    @Size(min = 2, max = 100, message = "Modelo deve ter entre 2 e 100 caracteres")
    private String modelo;

    @NotNull(message = "ID da marca é obrigatório")
    private Long marcaId;

    @NotNull(message = "Ano de fabricação é obrigatório")
    @Min(value = 1900, message = "Ano de fabricação deve ser maior que 1900")
    @Max(value = 2100, message = "Ano de fabricação inválido")
    private Integer anoFabricacao;

    @NotBlank(message = "Cor é obrigatória")
    @Size(min = 2, max = 50, message = "Cor deve ter entre 2 e 50 caracteres")
    private String cor;

    @NotNull(message = "Preço é obrigatório")
    @DecimalMin(value = "0.01", message = "Preço deve ser maior que zero")
    private BigDecimal preco;

    @NotNull(message = "Quilometragem é obrigatória")
    @Min(value = 0, message = "Quilometragem não pode ser negativa")
    private Integer quilometragem;

    @NotNull(message = "Status é obrigatório")
    private StatusVeiculo status;
}
