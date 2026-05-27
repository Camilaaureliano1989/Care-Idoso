package com.careidoso.service;

import com.careidoso.model.Idoso;
import com.careidoso.repository.IdosoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service de Idoso - contém as regras de negócio da aplicação.
 *
 * A camada Service fica entre o Controller e o Repository.
 * É aqui que colocamos validações e lógica antes de acessar o banco.
 *
 * @Service → indica ao Spring que esta classe é um componente de serviço
 */
@Service
public class IdosoService {

    /**
     * @Autowired → o Spring injeta automaticamente o Repository aqui.
     * Não precisamos criar o objeto manualmente (new IdosoRepository()).
     */
    @Autowired
    private IdosoRepository idosoRepository;

    // =============================================
    // LISTAR TODOS OS IDOSOS
    // =============================================

    /**
     * Retorna a lista completa de idosos cadastrados.
     */
    public List<Idoso> listarTodos() {
        return idosoRepository.findAll();
    }

    // =============================================
    // BUSCAR IDOSO POR ID
    // =============================================

    /**
     * Busca um idoso pelo ID.
     *
     * @param id - identificador do idoso
     * @return o idoso encontrado
     * @throws RuntimeException se o idoso não for encontrado
     */
    public Idoso buscarPorId(Long id) {
        Optional<Idoso> idoso = idosoRepository.findById(id);

        // Se não encontrar, lança uma exceção com mensagem amigável
        return idoso.orElseThrow(() ->
                new RuntimeException("Idoso com ID " + id + " não encontrado.")
        );
    }

    // =============================================
    // CADASTRAR NOVO IDOSO
    // =============================================

    /**
     * Cadastra um novo idoso no banco de dados.
     *
     * Regra de negócio:
     *  - Não permite cadastrar idoso com nome duplicado
     *
     * @param idoso - dados do novo idoso
     * @return o idoso salvo (com ID gerado)
     */
    public Idoso cadastrar(Idoso idoso) {
        // Regra: verifica se já existe um idoso com o mesmo nome
        List<Idoso> idososExistentes = idosoRepository.findByNomeContainingIgnoreCase(idoso.getNome());

        if (!idososExistentes.isEmpty()) {
            // Verifica se é exatamente o mesmo nome (não apenas parecido)
            boolean nomeExato = idososExistentes.stream()
                    .anyMatch(i -> i.getNome().equalsIgnoreCase(idoso.getNome()));

            if (nomeExato) {
                throw new RuntimeException("Já existe um idoso cadastrado com o nome: " + idoso.getNome());
            }
        }

        return idosoRepository.save(idoso);
    }

    // =============================================
    // ATUALIZAR IDOSO EXISTENTE
    // =============================================

    /**
     * Atualiza os dados de um idoso existente.
     *
     * @param id    - ID do idoso a ser atualizado
     * @param dados - novos dados do idoso
     * @return o idoso atualizado
     */
    public Idoso atualizar(Long id, Idoso dados) {
        // Verifica se o idoso existe antes de atualizar
        Idoso idosoExistente = buscarPorId(id);

        // Atualiza cada campo com os novos dados
        idosoExistente.setNome(dados.getNome());
        idosoExistente.setIdade(dados.getIdade());
        idosoExistente.setDataNascimento(dados.getDataNascimento());
        idosoExistente.setComorbidades(dados.getComorbidades());
        idosoExistente.setRestricoes(dados.getRestricoes());
        idosoExistente.setObservacoes(dados.getObservacoes());

        // Salva as alterações no banco
        return idosoRepository.save(idosoExistente);
    }

    // =============================================
    // REMOVER IDOSO
    // =============================================

    /**
     * Remove um idoso do banco pelo ID.
     *
     * @param id - ID do idoso a ser removido
     */
    public void remover(Long id) {
        // Verifica se o idoso existe antes de tentar remover
        Idoso idoso = buscarPorId(id);
        idosoRepository.delete(idoso);
    }

    // =============================================
    // MÉTODOS EXTRAS (bônus)
    // =============================================

    /**
     * Busca idosos pelo nome (parcial, sem distinção de maiúsculas).
     */
    public List<Idoso> buscarPorNome(String nome) {
        return idosoRepository.findByNomeContainingIgnoreCase(nome);
    }

    /**
     * Retorna a quantidade total de idosos cadastrados.
     */
    public long contarTotal() {
        return idosoRepository.count();
    }

}
