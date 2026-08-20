// js/rating.js

/**
 * Inicializa as avaliações com estrelas e corações em um container específico.
 * @param {HTMLElement} container - Elemento pai que contém os ratings.
 */
export function inicializarAvaliacoes(container) {
  // Seleciona todos os grupos de estrelas e corações dentro do container
  const gruposEstrelas = container.querySelectorAll('.rating-stars');
  const gruposCoracoes = container.querySelectorAll('.rating-hearts');

  // Processa grupos de estrelas
  gruposEstrelas.forEach(grupo => {
    configurarRating(grupo, 'star', 'avaliacao_visual');
  });

  // Processa grupos de corações
  gruposCoracoes.forEach(grupo => {
    configurarRating(grupo, 'heart', 'avaliacao_produtividade');
  });
}

/**
 * Configura um grupo de avaliação (estrelas ou corações).
 * @param {HTMLElement} grupo - Elemento contendo os itens (span) e um input hidden.
 * @param {string} tipo - 'star' ou 'heart'.
 * @param {string} nomeInput - Nome do campo hidden que armazenará o valor.
 */
function configurarRating(grupo, tipo, nomeInput) {
  const itens = grupo.querySelectorAll(`.${tipo}`);
  const inputHidden = grupo.querySelector('input[type="hidden"]');

  if (!itens.length || !inputHidden) return;

  // Define o valor inicial (padrão 0)
  let valorAtual = parseInt(inputHidden.value, 10) || 0;

  // Função para atualizar a aparência dos itens
  function atualizarAparencia(valor) {
    itens.forEach((item, index) => {
      const numero = index + 1;
      if (numero <= valor) {
        item.classList.add('active');
        item.textContent = tipo === 'star' ? '★' : '♥';
      } else {
        item.classList.remove('active');
        item.textContent = tipo === 'star' ? '☆' : '♡';
      }
    });
  }

  // Aplica a aparência inicial
  atualizarAparencia(valorAtual);

  // Evento de clique em cada item
  itens.forEach(item => {
    item.addEventListener('click', function() {
      const valor = parseInt(this.dataset.value, 10);
      if (!isNaN(valor)) {
        valorAtual = valor;
        inputHidden.value = valor;
        atualizarAparencia(valor);
      }
    });

    // Opcional: hover para pré-visualização
    item.addEventListener('mouseenter', function() {
      const valor = parseInt(this.dataset.value, 10);
      if (!isNaN(valor)) {
        // Mostra temporariamente, sem alterar o valor real
        itens.forEach((el, idx) => {
          const num = idx + 1;
          if (num <= valor) {
            el.textContent = tipo === 'star' ? '★' : '♥';
            el.style.color = tipo === 'star' ? '#f5b342' : '#e74c3c';
          } else {
            el.textContent = tipo === 'star' ? '☆' : '♡';
            el.style.color = '';
          }
        });
      }
    });

    item.addEventListener('mouseleave', function() {
      // Restaura a aparência com base no valor atual
      atualizarAparencia(valorAtual);
      // Restaura cores (já feita pela função)
    });
  });
}