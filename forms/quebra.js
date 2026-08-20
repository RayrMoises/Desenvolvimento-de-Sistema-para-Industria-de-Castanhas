// forms/quebra.js

export const id = 'quebra';
export const nome = 'Quebra Mecânica';

export function render() {
  return `
    <div class="form-card" id="form-quebra">
      <h2>Formulário de Quebra Mecânica</h2>
      <p class="form-desc">Registro de entrada e processamento inicial das castanhas.</p>

      <form id="frmQuebra" autocomplete="off">
        <!-- Responsável -->
        <div class="field-group">
          <label for="q-responsavel">Responsável</label>
          <select id="q-responsavel" name="responsavel" required>
            <option value="">Selecione o funcionário</option>
            <option value="Funcionário A">Funcionário A</option>
            <option value="Funcionário B">Funcionário B</option>
            <option value="Funcionário C">Funcionário C</option>
          </select>
        </div>

        <!-- Lote e Sublote -->
        <div class="field-group row">
          <div class="col">
            <label for="q-lote">Nº do Lote</label>
            <input type="text" id="q-lote" name="lote" placeholder="Ex: L2024-01" required>
          </div>
          <div class="col">
            <label for="q-sublote">Nº do Sublote</label>
            <input type="number" id="q-sublote" name="sublote" min="1" max="40" placeholder="1 a 40" required>
          </div>
        </div>

        <!-- Data e Horários -->
        <div class="field-group row">
          <div class="col">
            <label for="q-data">Data</label>
            <input type="date" id="q-data" name="data" required>
          </div>
          <div class="col">
            <label for="q-hora-inicio">Hora Início</label>
            <input type="time" id="q-hora-inicio" name="hora_inicio" required>
          </div>
        </div>

        <div class="field-group row">
          <div class="col">
            <label for="q-hora-pausa">Hora Pausa (Almoço)</label>
            <input type="time" id="q-hora-pausa" name="hora_pausa">
          </div>
          <div class="col">
            <label for="q-hora-pos">Hora Início Pós Almoço</label>
            <input type="time" id="q-hora-pos" name="hora_pos">
          </div>
        </div>

        <div class="field-group">
          <label for="q-hora-final">Hora Final</label>
          <input type="time" id="q-hora-final" name="hora_final" required>
        </div>

        <!-- Peso Dry Quebrada -->
        <div class="field-group">
          <label for="q-peso-dry">Peso Castanha Dry Quebrada (kg)</label>
          <input type="number" id="q-peso-dry" name="peso_dry" step="0.01" min="0" required>
        </div>

        <!-- Tamanho -->
        <div class="field-group">
          <label>Tamanho</label>
          <div class="radio-group">
            <label><input type="radio" name="tamanho" value="Pequena PP"> Pequena PP</label>
            <label><input type="radio" name="tamanho" value="Pequena"> Pequena</label>
            <label><input type="radio" name="tamanho" value="Média"> Média</label>
            <label><input type="radio" name="tamanho" value="Graúda"> Graúda</label>
          </div>
        </div>

        <!-- Pesos por categoria -->
        <div class="field-group row">
          <div class="col">
            <label for="q-peso-inteira">Peso Inteira (kg)</label>
            <input type="number" id="q-peso-inteira" name="peso_inteira" step="0.01" min="0">
          </div>
          <div class="col">
            <label for="q-peso-quebrada">Peso Quebrada (kg)</label>
            <input type="number" id="q-peso-quebrada" name="peso_quebrada" step="0.01" min="0">
          </div>
        </div>

        <div class="field-group row">
          <div class="col">
            <label for="q-peso-ferida">Peso Ferida (kg)</label>
            <input type="number" id="q-peso-ferida" name="peso_ferida" step="0.01" min="0">
          </div>
          <div class="col">
            <label for="q-peso-podre">Peso Podre (kg)</label>
            <input type="number" id="q-peso-podre" name="peso_podre" step="0.01" min="0">
          </div>
        </div>

        <div class="field-group">
          <label for="q-peso-amarela">Peso Amarela (kg)</label>
          <input type="number" id="q-peso-amarela" name="peso_amarela" step="0.01" min="0">
        </div>

        <!-- Avaliações com estrelas e corações -->
        <div class="field-group">
          <label>Avaliação Visual (1 a 5 estrelas)</label>
          <div class="rating-stars" data-rating="visual">
            <span class="star" data-value="1">☆</span>
            <span class="star" data-value="2">☆</span>
            <span class="star" data-value="3">☆</span>
            <span class="star" data-value="4">☆</span>
            <span class="star" data-value="5">☆</span>
            <input type="hidden" name="avaliacao_visual" value="0">
          </div>
        </div>

        <div class="field-group">
          <label>Avaliação Produtividade da Equipe (1 a 5 corações)</label>
          <div class="rating-hearts" data-rating="produtividade">
            <span class="heart" data-value="1">♡</span>
            <span class="heart" data-value="2">♡</span>
            <span class="heart" data-value="3">♡</span>
            <span class="heart" data-value="4">♡</span>
            <span class="heart" data-value="5">♡</span>
            <input type="hidden" name="avaliacao_produtividade" value="0">
          </div>
        </div>

        <!-- Observações -->
        <div class="field-group">
          <label for="q-obs">Observações</label>
          <textarea id="q-obs" name="observacoes" rows="3"></textarea>
        </div>

        <!-- Botão de envio -->
        <button type="submit" class="btn-primary">Registrar Quebra Mecânica</button>
      </form>
    </div>
  `;
}