// forms/desidratacao.js

export const id = 'desidratacao';
export const nome = 'Desidratação';

export function render() {
  return `
    <div class="form-card" id="form-desidratacao">
      <h2>Formulário de Desidratação</h2>
      <p class="form-desc">Registro do processo de secagem após a quebra mecânica.</p>

      <form id="frmDesidratacao" autocomplete="off">
        <!-- Responsável -->
        <div class="field-group">
          <label for="d-responsavel">Responsável</label>
          <select id="d-responsavel" name="responsavel" required>
            <option value="">Selecione o funcionário</option>
            <option value="Funcionário A">Funcionário A</option>
            <option value="Funcionário B">Funcionário B</option>
            <option value="Funcionário C">Funcionário C</option>
          </select>
        </div>

        <!-- Lote e Sublote (pré-preenchidos) -->
        <div class="field-group row">
          <div class="col">
            <label for="d-lote">Nº do Lote</label>
            <input type="text" id="d-lote" name="lote" readonly required>
            <span class="field-help">Preenchido automaticamente do formulário anterior</span>
          </div>
          <div class="col">
            <label for="d-sublote">Nº do Sublote</label>
            <input type="number" id="d-sublote" name="sublote" readonly required>
            <span class="field-help">Preenchido automaticamente do formulário anterior</span>
          </div>
        </div>

        <!-- Data e Hora -->
        <div class="field-group row">
          <div class="col">
            <label for="d-data">Data</label>
            <input type="date" id="d-data" name="data" required>
          </div>
          <div class="col">
            <label for="d-hora">Hora</label>
            <input type="time" id="d-hora" name="hora" required>
          </div>
        </div>

        <!-- Umidade Medida -->
        <div class="field-group">
          <label for="d-umidade">Umidade Medida (%)</label>
          <input type="number" id="d-umidade" name="umidade" step="0.1" min="0" max="100" required>
          <span class="field-help">Valor crítico para garantir secagem adequada</span>
        </div>

        <!-- Avaliações -->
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
          <label for="d-obs">Observações</label>
          <textarea id="d-obs" name="observacoes" rows="3"></textarea>
        </div>

        <button type="submit" class="btn-primary">Registrar Desidratação</button>
      </form>
    </div>
  `;
}