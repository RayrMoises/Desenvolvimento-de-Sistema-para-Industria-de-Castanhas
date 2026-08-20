// js/abas.js

/**
 * Configura a navegação por abas.
 * @param {Object} opcoes
 * @param {HTMLElement} opcoes.container - Elemento onde os formulários são renderizados
 * @param {Object} opcoes.formularios - Mapeamento { id: modulo }
 * @param {string} opcoes.inicial - ID do formulário inicial
 * @param {Function} opcoes.aoTrocar - Callback chamado ao trocar de aba (recebe o ID)
 */
export function configurarAbas({ container, formularios, inicial, aoTrocar }) {
    const botoes = document.querySelectorAll('.tab-btn');

    // Função para ativar uma aba específica
    function ativarAba(id) {
        // Atualiza classe active nos botões
        botoes.forEach(btn => {
            const tabId = btn.dataset.tab;
            if (tabId === id) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Dispara o callback de troca, se fornecido
        if (typeof aoTrocar === 'function') {
            aoTrocar(id);
        }
    }

    // Adiciona evento de clique em cada botão
    botoes.forEach(btn => {
        btn.addEventListener('click', function(event) {
            const tabId = this.dataset.tab;

            // Verifica se o formulário existe
            if (!tabId || !formularios[tabId]) {
                container.innerHTML = `
                    <div class="erro-carregamento">
                        <p>⚠️ Falha ao carregar dados.</p>
                        <p class="erro-detalhe">Aba "${tabId || 'desconhecida'}" não está disponível.</p>
                    </div>
                `;
                console.warn(`Tentativa de acessar aba inválida: "${tabId}"`);
                return;
            }

            // Ativa a nova aba
            ativarAba(tabId);
        });
    });

    // Ativa a aba inicial, se existir
    if (inicial && formularios[inicial]) {
        ativarAba(inicial);
    } else {
        // Se a inicial não existir, exibe erro
        container.innerHTML = `
            <div class="erro-carregamento">
                <p>⚠️ Falha ao carregar dados.</p>
                <p class="erro-detalhe">Aba inicial "${inicial || 'não definida'}" não encontrada.</p>
            </div>
        `;
        console.error(`Aba inicial "${inicial}" não existe.`);
    }
}