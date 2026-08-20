// js/coleta.js

/**
 * Coleta todos os dados de um formulário específico dentro do container.
 * @param {string} formularioId - 'quebra', 'desidratacao', 'selecao'
 * @param {HTMLElement} container - Elemento pai onde o formulário está renderizado.
 * @returns {Object} Dados do formulário.
 */
export function coletarDadosFormulario(formularioId, container) {
    // Encontra o formulário dentro do container
    const form = container.querySelector('form');
    if (!form) {
        console.error('Formulário não encontrado.');
        return null;
    }

    // Cria um FormData a partir do formulário
    const formData = new FormData(form);
    const dados = {};

    // Itera sobre os campos do FormData
    for (let [key, value] of formData.entries()) {
        // Se já existir uma chave (ex: radio buttons), converte para array ou mantém
        if (dados.hasOwnProperty(key)) {
            if (Array.isArray(dados[key])) {
                dados[key].push(value);
            } else {
                dados[key] = [dados[key], value];
            }
        } else {
            dados[key] = value;
        }
    }

    // Adiciona metadados: id do formulário, data/hora da coleta
    dados._formulario = formularioId;
    dados._timestamp = new Date().toISOString();

    return dados;
}

/**
 * Envia os dados para o Google Apps Script (via POST).
 * @param {Object} dados - Objeto com os dados do formulário.
 * @param {string} url - URL do webhook do Google Apps Script.
 * @returns {Promise}
 */
export function enviarDadosParaPlanilha(dados, url) {
    // URL padrão (substituir futuramente pela real)
    const endpoint = url || 'https://script.google.com/macros/s/SEU_ID/exec';

    return fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors', // Importante para evitar CORS
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(dados),
    })
    .then(response => {
        // Como usamos no-cors, a resposta é opaca, não conseguimos ler o conteúdo.
        // Mas podemos considerar que deu certo se não houve erro de rede.
        console.log('Dados enviados com sucesso (simulação).', dados);
        return { success: true };
    })
    .catch(error => {
        console.error('Erro ao enviar dados:', error);
        return { success: false, error };
    });
}