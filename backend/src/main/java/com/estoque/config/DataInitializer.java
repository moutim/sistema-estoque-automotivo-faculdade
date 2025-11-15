package com.estoque.config;

import com.estoque.model.Marca;
import com.estoque.model.Veiculo;
import com.estoque.model.Veiculo.StatusVeiculo;
import com.estoque.repository.MarcaRepository;
import com.estoque.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(MarcaRepository marcaRepository, VeiculoRepository veiculoRepository) {
        return args -> {
            if (marcaRepository.count() == 0) {
                log.info("Inicializando dados de exemplo...");

                // Criar marcas
                Marca honda = new Marca();
                honda.setNome("Honda");
                honda = marcaRepository.save(honda);

                Marca toyota = new Marca();
                toyota.setNome("Toyota");
                toyota = marcaRepository.save(toyota);

                Marca volkswagen = new Marca();
                volkswagen.setNome("Volkswagen");
                volkswagen = marcaRepository.save(volkswagen);

                Marca ford = new Marca();
                ford.setNome("Ford");
                ford = marcaRepository.save(ford);

                Marca chevrolet = new Marca();
                chevrolet.setNome("Chevrolet");
                chevrolet = marcaRepository.save(chevrolet);

                log.info("Marcas criadas com sucesso!");

                // Criar veículos
                Veiculo civic = new Veiculo();
                civic.setModelo("Civic");
                civic.setMarca(honda);
                civic.setAnoFabricacao(2022);
                civic.setCor("Branco");
                civic.setPreco(new BigDecimal("85000.00"));
                civic.setQuilometragem(15000);
                civic.setStatus(StatusVeiculo.DISPONIVEL);
                veiculoRepository.save(civic);

                Veiculo corolla = new Veiculo();
                corolla.setModelo("Corolla");
                corolla.setMarca(toyota);
                corolla.setAnoFabricacao(2021);
                corolla.setCor("Prata");
                corolla.setPreco(new BigDecimal("78000.00"));
                corolla.setQuilometragem(25000);
                corolla.setStatus(StatusVeiculo.VENDIDO);
                veiculoRepository.save(corolla);

                Veiculo gol = new Veiculo();
                gol.setModelo("Gol");
                gol.setMarca(volkswagen);
                gol.setAnoFabricacao(2020);
                gol.setCor("Vermelho");
                gol.setPreco(new BigDecimal("45000.00"));
                gol.setQuilometragem(35000);
                gol.setStatus(StatusVeiculo.DISPONIVEL);
                veiculoRepository.save(gol);

                Veiculo fiesta = new Veiculo();
                fiesta.setModelo("Fiesta");
                fiesta.setMarca(ford);
                fiesta.setAnoFabricacao(2019);
                fiesta.setCor("Azul");
                fiesta.setPreco(new BigDecimal("42000.00"));
                fiesta.setQuilometragem(48000);
                fiesta.setStatus(StatusVeiculo.DISPONIVEL);
                veiculoRepository.save(fiesta);

                Veiculo onix = new Veiculo();
                onix.setModelo("Onix");
                onix.setMarca(chevrolet);
                onix.setAnoFabricacao(2023);
                onix.setCor("Preto");
                onix.setPreco(new BigDecimal("68000.00"));
                onix.setQuilometragem(8000);
                onix.setStatus(StatusVeiculo.DISPONIVEL);
                veiculoRepository.save(onix);

                log.info("Veículos criados com sucesso!");
                log.info("Dados de exemplo inicializados!");
            } else {
                log.info("Banco de dados já possui dados, pulando inicialização...");
            }
        };
    }
}
