// js/submissao.js

// URL do Google Apps Script (substitua pela sua URL quando disponível)
const API_URL = 'https://script.google.com/macros/s/SEU_ID_AQUI/exec';

/**
 * Configura o formulário para submissão via fetch.
 * @param {HTMLFormElement} form - O formulário a ser configurado
 * @param {string} tipo - Identificador do formulário ('quebra', 'desidratacao', 'selecao')
 */
export function configurarSubmissao(form, tipo) {
    if (!form) return;

    // Remove listener antigo para evitar duplicação
    form.removeEventListener('submit', handleSubmit);
    form.addEventListener('submit', handleSubmit);

    async function handleSubmit(event) {
        event.preventDefault();

        // Coleta os dados do formulário
        const dados = coletarDados(form, tipo);

        // Validação básica (campos obrigatórios)
        if (!validarDados(dados)) {
            alert('Preencha todos os campos obrigatórios.');
            return;
        }

        try {
            // Mostra indicador de carregamento (opcional)
            const btn = form.querySelector('button[type="submit"]');
            const textoOriginal = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            // Envia para a API
            const response = await fetch(API_URL, {
                method: 'POST',
                mode: 'no-cors', // Necessário para Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dados)
            });

            // Como usamos no-cors, não conseguimos ler a resposta.
            // Mas o Apps Script pode retornar um status via redirecionamento.
            // Vamos considerar que deu certo.
            alert('Dados registrados com sucesso!');
            form.reset();

            // Reseta as avaliações visuais (estrelas/corações)
            resetarAvaliacoes(form);

        } catch (erro) {
            console.error('Erro ao enviar dados:', erro);
            alert('Erro ao registrar. Tente novamente.');
        } finally {
            // Restaura o botão
            const btn = form.querySelector('button[type="submit"]');
            btn.textContent = textoOriginal || 'Registrar';
            btn.disabled = false;
        }
    }
}

/**
 * Coleta todos os dados do formulário em um objeto.
 * @param {HTMLFormElement} form 
 * @param {string} tipo 
 * @returns {Object}
 */
function coletarDados(form, tipo) {
    const formData = new FormData(form);
    const dados = {
        tipo: tipo,
        timestamp: new Date().toISOString()
    };

    for (let [key, value] of formData.entries()) {
        // Ignora campos vazios ou com valor 0 (exceto se for importante)
        if (value === '' || value === null) continue;
        dados[key] = value;
    }

    return dados;
}

/**
 * Valida se todos os campos obrigatórios estão preenchidos.
 * @param {Object} dados 
 * @returns {boolean}
 */
function validarDados(dados) {
    // Define campos obrigatórios por tipo (exemplo)
    const obrigatorios = {
        quebra: ['responsavel', 'lote', 'sublote', 'data', 'hora_inicio', 'hora_final', 'peso_dry'],
        desidratacao: ['responsavel', 'lote', 'sublote', 'data', 'hora', 'umidade'],
        selecao: ['responsavel', 'lote', 'sublote', 'data_entrada_forno', 'data_selecao', 'umidade', 'qualidade']
    };

    const campos = obrigatorios[tipo] || [];
    for (let campo of campos) {
        if (!dados[campo] || dados[campo].trim() === '') {
            alert(`Campo "${campo}" é obrigatório.`);
            return false;
        }
    }
    return true;
}

/**
 * Reseta as avaliações visuais (estrelas e corações) após submissão.
 */
function resetarAvaliacoes(form) {
    const stars = form.querySelectorAll('.star');
    const hearts = form.querySelectorAll('.heart');
    const inputs = form.querySelectorAll('input[type="hidden"]');

    stars.forEach(el => el.classList.remove('active'));
    hearts.forEach(el => el.classList.remove('active'));
    inputs.forEach(el => {
        if (el.name.includes('avaliacao')) {
            el.value = '0';
        }
    });
}