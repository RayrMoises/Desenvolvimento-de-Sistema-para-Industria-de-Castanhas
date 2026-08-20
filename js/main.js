// js/main.js

import * as Quebra from '../forms/quebra.js';
import * as Desidratacao from '../forms/desidratacao.js';
import * as Selecao from '../forms/selecao.js';
import { configurarAbas } from './abas.js';
import { inicializarAvaliacoes } from './rating.js';
import { configurarSubmissao } from './submissao.js';

const formularios = {
    quebra: Quebra,
    desidratacao: Desidratacao,
    selecao: Selecao
};

const container = document.getElementById('formContainer');

function renderizarFormulario(id) {
    const modulo = formularios[id];

    if (!modulo || typeof modulo.render !== 'function') {
        container.innerHTML = `
            <div class="erro-carregamento">
                <p>⚠️ Falha ao carregar dados.</p>
                <p class="erro-detalhe">Formulário "${id}" não encontrado ou inválido.</p>
            </div>
        `;
        console.error(`Formulário "${id}" não está disponível.`);
        return;
    }

    try {
        container.innerHTML = modulo.render();
        // Dispara evento para que os comportamentos sejam inicializados
        document.dispatchEvent(new CustomEvent('formularioCarregado', { 
            detail: { id, container } 
        }));
    } catch (erro) {
        console.error(`Erro ao renderizar "${id}":`, erro);
        container.innerHTML = `
            <div class="erro-carregamento">
                <p>⚠️ Falha ao carregar dados.</p>
                <p class="erro-detalhe">Erro interno: ${erro.message}</p>
            </div>
        `;
    }
}

// Configura a navegação por abas (já chama o callback com a aba inicial)
configurarAbas({
    container: container,
    formularios: formularios,
    inicial: 'quebra',
    aoTrocar: renderizarFormulario  // será chamado para a inicial também
});

// Escuta o evento para inicializar avaliações e submissão APÓS o HTML estar no DOM
document.addEventListener('formularioCarregado', function(e) {
    const { container: cont, id } = e.detail;
    // Inicializa avaliações
    inicializarAvaliacoes(cont);
    
    // Configura submissão para o formulário que está dentro do container
    const form = cont.querySelector('form');
    if (form) {
        configurarSubmissao(form, id);
    }
});