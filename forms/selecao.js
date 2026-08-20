// forms/selecao.js

export const id = 'selecao';
export const nome = 'Seleção Pós Forno';

export function render() {
  return `
    <div class="form-card" id="form-selecao">
      <h2>Formulário de Seleção Pós Forno</h2>
      <p class="form-desc">Registro da pesagem e classificação final após o forno.</p>

      <form id="frmSelecao" autocomplete="off">
        <!-- Responsável -->
        <div class="field-group">
          <label for="s-responsavel">Responsável</label>
          <select id="s-responsavel" name="responsavel" required>
            <option value="">Selecione o funcionário</option>
            <option value="Funcionário A">Funcionário A</option>
            <option value="Funcionário B">Funcionário B</option>
            <option value="Funcionário C">Funcionário C</option>
          </select>
        </div>

        <!-- Lote e Sublote -->
        <div class="field-group row">
          <div class="col">
            <label for="s-lote">Nº do Lote</label>
            <input type="text" id="s-lote" name="lote" readonly required>
          </div>
          <div class="col">
            <label for="s-sublote">Nº do Sublote</label>
            <input type="number" id="s-sublote" name="sublote" readonly required>
          </div>
        </div>

        <!-- Datas -->
        <div class="field-group row">
          <div class="col">
            <label for="s-data-entrada">Data de Entrada no Forno</label>
            <input type="date" id="s-data-entrada" name="data_entrada_forno" required>
          </div>
          <div class="col">
            <label for="s-data-selecao">Data de Seleção</label>
            <input type="date" id="s-data-selecao" name="data_selecao" required>
          </div>
        </div>

        <!-- Seção: Pesagem em Sacos -->
        <fieldset class="fieldset-section">
          <legend>Pesagem em Sacos (20 kg)</legend>

          <div class="field-group row">
            <div class="col">
              <label for="s-sacos-media">Sacos Média (kg)</label>
              <input type="number" id="s-sacos-media" name="sacos_media" step="0.01" min="0" value="0">
            </div>
            <div class="col">
              <label for="s-sobras-media">Sobras Média (kg)</label>
              <input type="number" id="s-sobras-media" name="sobras_media" step="0.01" min="0" value="0">
            </div>
          </div>

          <div class="field-group row">
            <div class="col">
              <label for="s-sacos-inteira">Sacos Inteira (kg)</label>
              <input type="number" id="s-sacos-inteira" name="sacos_inteira" step="0.01" min="0" value="0">
            </div>
            <div class="col">
              <label for="s-sobras-inteira">Sobras Inteira (kg)</label>
              <input type="number" id="s-sobras-inteira" name="sobras_inteira" step="0.01" min="0" value="0">
            </div>
          </div>

          <div class="field-group row">
            <div class="col">
              <label for="s-sacos-quebradas">Sacos Quebradas (kg)</label>
              <input type="number" id="s-sacos-quebradas" name="sacos_quebradas" step="0.01" min="0" value="0">
            </div>
            <div class="col">
              <label for="s-sacos-pequena">Sacos Pequena (kg)</label>
              <input type="number" id="s-sacos-pequena" name="sacos_pequena" step="0.01" min="0" value="0">
            </div>
          </div>

          <div class="field-group row">
            <div class="col">
              <label for="s-sobras-pequena">Sobras Pequena (kg)</label>
              <input type="number" id="s-sobras-pequena" name="sobras_pequena" step="0.01" min="0" value="0">
            </div>
            <div class="col">
              <label for="s-peso-descarte">Peso Descarte (kg)</label>
              <input type="number" id="s-peso-descarte" name="peso_descarte" step="0.01" min="0" value="0">
            </div>
          </div>
        </fieldset>

        <!-- Umidade -->
        <div class="field-group">
          <label for="s-umidade">Umidade Medida (%)</label>
          <input type="number" id="s-umidade" name="umidade" step="0.1" min="0" max="100" required>
        </div>

        <!-- Situação da Seleção -->
        <div class="field-group">
          <label>Situação da Seleção</label>
          <div class="radio-group">
            <label><input type="radio" name="situacao" value="Em Andamento" checked> Sublote em Andamento</label>
            <label><input type="radio" name="situacao" value="Finalizado"> Sublote Finalizado</label>
          </div>
        </div>

        <!-- Qualidade da Castanha -->
        <div class="field-group">
          <label for="s-qualidade">Qualidade da Castanha</label>
          <select id="s-qualidade" name="qualidade" required>
            <option value="">Selecione</option>
            <option value="Não aprovada (Mofada)">Não aprovada (Mofada)</option>
            <option value="Castanha Amarelada">Castanha Amarelada</option>
            <option value="Castanha Verde (Umidade Alta)">Castanha Verde (Umidade Alta)</option>
            <option value="Castanha Razoável (Não muito crocante)">Castanha Razoável (Não muito crocante)</option>
            <option value="Castanha Boa e Crocante">Castanha Boa e Crocante</option>
            <option value="Outro">Outro</option>
          </select>
        </div>

        <!-- Campo "Outro" (aparece condicionalmente) -->
        <div class="field-group" id="s-outro-container" style="display:none;">
          <label for="s-outro-especificar">Especificar outro</label>
          <input type="text" id="s-outro-especificar" name="qualidade_outro" placeholder="Descreva a qualidade...">
        </div>

        <!-- Observações -->
        <div class="field-group">
          <label for="s-obs">Observações</label>
          <textarea id="s-obs" name="observacoes" rows="3"></textarea>
        </div>

        <button type="submit" class="btn-primary">Registrar Seleção Pós Forno</button>
      </form>
    </div>
  `;
}