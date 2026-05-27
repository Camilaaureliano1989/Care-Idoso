package com.careidoso.repository;

import com.careidoso.model.Idoso;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository de Idoso - responsável pelo acesso ao banco de dados.
 *
 * Ao estender JpaRepository, o Spring já fornece automaticamente:
 *  - findAll()         → lista todos os idosos
 *  - findById(id)      → busca por ID
 *  - save(idoso)       → salva ou atualiza
 *  - deleteById(id)    → remove pelo ID
 *  - existsById(id)    → verifica se existe
 *  - count()           → conta registros
 *  - e muito mais!
 *
 * Não é necessário escrever SQL para operações básicas.
 */
@Repository
public interface IdosoRepository extends JpaRepository<Idoso, Long> {

    /**
     * Busca idosos cujo nome contenha o texto informado (ignora maiúsculas/minúsculas).
     * O Spring gera o SQL automaticamente pelo nome do método.
     *
     * Exemplo: buscarPorNome("maria") → retorna todos com "maria" no nome
     */
    List<Idoso> findByNomeContainingIgnoreCase(String nome);

    /**
     * Busca idosos por faixa de idade.
     * Ex: buscarEntre(65, 80) → retorna idosos com 65 a 80 anos
     */
    List<Idoso> findByIdadeBetween(Integer idadeMin, Integer idadeMax);

}
