package com.estoque.repository;

import com.estoque.model.Veiculo;
import com.estoque.model.Veiculo.StatusVeiculo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VeiculoRepository extends JpaRepository<Veiculo, Long> {
    
    List<Veiculo> findByStatus(StatusVeiculo status);
    
    List<Veiculo> findByMarcaId(Long marcaId);
    
    @Query("SELECT v FROM Veiculo v WHERE " +
           "LOWER(v.modelo) LIKE LOWER(CONCAT('%', :modelo, '%'))")
    List<Veiculo> findByModeloContaining(@Param("modelo") String modelo);
    
    @Query("SELECT v FROM Veiculo v WHERE " +
           "LOWER(v.marca.nome) LIKE LOWER(CONCAT('%', :marca, '%'))")
    List<Veiculo> findByMarcaNomeContaining(@Param("marca") String marca);
}
