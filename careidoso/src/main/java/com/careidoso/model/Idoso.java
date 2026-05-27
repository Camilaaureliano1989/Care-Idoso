package com.careidoso.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;

import java.time.LocalDate;

/**
 * Entidade Idoso - representa a tabela "idosos" no banco de dados.
 *
 * @Entity  → indica que esta classe é uma entidade JPA (mapeada para uma tabela)
 * @Table   → define o nome da tabela no banco de dados
 */
@Entity
@Table(name = "idosos")
public class Idoso {

    /**
     * Identificador único gerado automaticamente pelo banco.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Nome completo do idoso. Campo obrigatório.
     */
    @NotBlank(message = "O nome é obrigatório")
    @Column(nullable = false, length = 150)
    private String nome;

    /**
     * Idade do idoso. Deve estar entre 60 e 120 anos.
     */
    @NotNull(message = "A idade é obrigatória")
    @Min(value = 60, message = "A idade mínima é 60 anos")
    @Max(value = 120, message = "A idade máxima é 120 anos")
    @Column(nullable = false)
    private Integer idade;

    /**
     * Data de nascimento no formato YYYY-MM-DD.
     */
    @NotNull(message = "A data de nascimento é obrigatória")
    @Column(name = "data_nascimento", nullable = false)
    private LocalDate dataNascimento;

    /**
     * Comorbidades do idoso (ex: diabetes, hipertensão, etc.).
     * Campo opcional - pode ser deixado em branco.
     */
    @Column(columnDefinition = "TEXT")
    private String comorbidades;

    /**
     * Restrições do idoso (ex: sem glúten, alergia a medicamento, etc.).
     * Campo opcional.
     */
    @Column(columnDefinition = "TEXT")
    private String restricoes;

    /**
     * Observações gerais sobre o idoso.
     * Campo opcional.
     */
    @Column(columnDefinition = "TEXT")
    private String observacoes;

    // =============================================
    // Construtores
    // =============================================

    /** Construtor padrão (necessário para o JPA) */
    public Idoso() {
    }

    /** Construtor com todos os campos */
    public Idoso(Long id, String nome, Integer idade, LocalDate dataNascimento,
                 String comorbidades, String restricoes, String observacoes) {
        this.id = id;
        this.nome = nome;
        this.idade = idade;
        this.dataNascimento = dataNascimento;
        this.comorbidades = comorbidades;
        this.restricoes = restricoes;
        this.observacoes = observacoes;
    }

    // =============================================
    // Getters e Setters
    // =============================================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Integer getIdade() {
        return idade;
    }

    public void setIdade(Integer idade) {
        this.idade = idade;
    }

    public LocalDate getDataNascimento() {
        return dataNascimento;
    }

    public void setDataNascimento(LocalDate dataNascimento) {
        this.dataNascimento = dataNascimento;
    }

    public String getComorbidades() {
        return comorbidades;
    }

    public void setComorbidades(String comorbidades) {
        this.comorbidades = comorbidades;
    }

    public String getRestricoes() {
        return restricoes;
    }

    public void setRestricoes(String restricoes) {
        this.restricoes = restricoes;
    }

    public String getObservacoes() {
        return observacoes;
    }

    public void setObservacoes(String observacoes) {
        this.observacoes = observacoes;
    }

    // =============================================
    // toString (útil para debug)
    // =============================================

    @Override
    public String toString() {
        return "Idoso{" +
                "id=" + id +
                ", nome='" + nome + '\'' +
                ", idade=" + idade +
                ", dataNascimento=" + dataNascimento +
                '}';
    }
}
