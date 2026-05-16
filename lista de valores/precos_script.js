// ===== OBSERVAÇÃO =====
// Exibida sempre no topo como aviso especial
const observacao = {
  name: "Acima de 23 km",
  note: "Qualquer destino fora de BH acima de 23 km",
  price: 45
};

// ===== REGIÕES ESPECIAIS =====
// Municípios e regiões fora de BH com preço fixo
const especiais = [
  { name: "Região de Contagem", note: "Toda a região", price: 40 },
  { name: "Ibirité",            note: "Município",     price: 80 },
  { name: "Sabará",             note: "Município",     price: 40 },
  { name: "Eldorado",           note: "Bairro/Região", price: 38 },
];

// ===== BAIRROS E REGIÕES ATENDIDAS =====
const bairros = [
  { name: "Arão Reis", price: 22 },
  { name: "Baronesa", price: 45 },
  { name: "Barreiro", price: 40 },
  { name: "Belmonte", price: 25 },
  { name: "Belvedere", price: 30 },
  { name: "Boa Vista", price: 20 },
  { name: "Bom Jesus", price: 20 },
  { name: "Buritis", price: 30 },
  { name: "Caetano Furquim", price: 22 },
  { name: "Caiçara", price: 22 },
  { name: "Calafate", price: 27 },
  { name: "Califórnia", price: 25 },
  { name: "Camargos", price: 32 },
  { name: "Canaã", price: 27 },
  { name: "Centro", price: 20 },
  { name: "Céu Azul", price: 27 },
  { name: "Cidade Nova", price: 20 },
  { name: "Concórdia", price: 20 },
  { name: "Coração Eucarístico", price: 27 },
  { name: "Dom Silvério", price: 25 },
  { name: "Dona Clara", price: 18 },
  { name: "Esplanada", price: 22 },
  { name: "Estoril", price: 30 },
  { name: "Floramar", price: 25 },
  { name: "Floresta", price: 20 },
  { name: "Frimisa", price: 45 },
  { name: "Funcionários", price: 25 },
  { name: "Glória", price: 27 },
  { name: "Guarani", price: 25 },
  { name: "Havaí", price: 30 },
  { name: "Horto", price: 20 },
  { name: "Ipiranga", price: 20 },
  { name: "Itapoã", price: 22 },
  { name: "Jaqueline", price: 27 },
  { name: "Juliana", price: 25 },
  { name: "Lagoinha", price: 21 },
  { name: "Lajedo", price: 25 },
  { name: "Liberdade", price: 18 },
  { name: "Lourdes", price: 25 },
  { name: "Luxemburgo", price: 22 },
  { name: "Mangabeiras", price: 27 },
  { name: "Mantiqueira", price: 27 },
  { name: "Nova Granada", price: 25 },
  { name: "Olhos d'Água", price: 45 },
  { name: "Padre Eustáquio", price: 25 },
  { name: "Pampulha", price: 22 },
  { name: "Paraíso", price: 25 },
  { name: "Pompeia", price: 22 },
  { name: "Prado", price: 21 },
  { name: "Primeiro de Maio", price: 18 },
  { name: "Providência", price: 18 },
  { name: "Ribeiro de Abreu", price: 21 },
  { name: "Sagrada Família", price: 21 },
  { name: "Salgado Filho", price: 25 },
  { name: "Santa Efigênia", price: 25 },
  { name: "Santa Inês", price: 20 },
  { name: "Santa Rosa", price: 22 },
  { name: "Santa Tereza", price: 21 },
  { name: "Santo Agostinho", price: 25 },
  { name: "São Benedito", price: 42 },
  { name: "São Cristóvão", price: 20 },
  { name: "São Francisco", price: 18 },
  { name: "São Gabriel", price: 20 },
  { name: "São Geraldo", price: 22 },
  { name: "São João Batista", price: 25 },
  { name: "São Lucas", price: 22 },
  { name: "São Marcos", price: 20 },
  { name: "São Pedro", price: 23 },
  { name: "Savassi", price: 25 },
  { name: "Serra", price: 20 },
  { name: "Sion", price: 27 },
  { name: "Suzana", price: 18 },
  { name: "Taquaril", price: 25 },
  { name: "Tupi", price: 21 },
  { name: "Venda Nova", price: 27 },
  { name: "Vera Cruz", price: 25 },
  { name: "Vista Alegre", price: 40 },
  { name: "Vista do Sol", price: 27 }
];

// Ordena os bairros em ordem alfabética
bairros.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

// Filtro atual selecionado
let currentFilter = 'todos';

// ===== FAIXA DE PREÇO (cor do card) =====
function getTier(price) {
  if (!price)      return '';
  if (price <= 20) return 'tier-1'; // verde
  if (price <= 25) return 'tier-2'; // amarelo
  if (price <= 30) return 'tier-3'; // laranja
  return 'tier-4';                  // vermelho
}

// ===== DEFINIR FILTRO =====
function setFilter(f, el) {
  currentFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  render();
}

// Verifica se o preço passa pelo filtro atual
function matchFilter(price) {
  if (currentFilter === 'todos')   return true;
  if (!price)                      return false;
  if (currentFilter === 'ate20')   return price <= 20;
  if (currentFilter === '20a25')   return price >= 21 && price <= 25;
  if (currentFilter === '26a30')   return price >= 26 && price <= 30;
  if (currentFilter === 'acima30') return price > 30;
  return true;
}

// ===== ATUALIZAR CARDS DE ESTATÍSTICAS =====
function updateStats(visibleBairros) {
  const all     = [...especiais.map(e => e.price), ...bairros.map(b => b.price)].filter(Boolean);
  const visible = visibleBairros.map(b => b.price).filter(Boolean);
  const min = visible.length ? Math.min(...visible) : Math.min(...all);
  const max = visible.length ? Math.max(...visible) : Math.max(...all);
  document.getElementById('stat-total').textContent = visibleBairros.length + especiais.length;
  document.getElementById('stat-min').textContent   = `R$${min}`;
  document.getElementById('stat-max').textContent   = `R$${max}`;
}

// ===== RENDERIZAR TUDO =====
function render() {
  const search  = document.getElementById('search').value.trim().toLowerCase();
  const wrapper = document.getElementById('table-wrap');

  // Filtra bairros por busca e filtro
  const filtered = bairros.filter(b => {
    const matchSearch = !search || b.name.toLowerCase().includes(search);
    const matchF      = matchFilter(b.price);
    return matchSearch && matchF;
  });

  // Filtra regiões especiais
  const filtEspeciais = especiais.filter(e => {
    const matchSearch = !search || e.name.toLowerCase().includes(search);
    const matchF      = matchFilter(e.price);
    return matchSearch && matchF;
  });

  updateStats(filtered);

  // Mostra contagem de resultados quando há busca/filtro ativo
  const total = filtered.length + filtEspeciais.length;
  document.getElementById('result-count').textContent =
    search || currentFilter !== 'todos'
      ? `${total} resultado${total !== 1 ? 's' : ''} encontrado${total !== 1 ? 's' : ''}`
      : '';

  // Sem resultados
  if (!total) {
    wrapper.innerHTML = `
      <div class="no-result">
        <div class="no-result-icon">🔍</div>
        <p>Nenhum bairro encontrado para "<strong>${search}</strong>"</p>
      </div>
    `;
    return;
  }

  let html = '';

  // OBSERVAÇÃO — sempre no topo quando não há busca nem filtro
  if (!search && currentFilter === 'todos') {
    html += `
      <div class="obs-section">
        <div class="special-title">Observação</div>
        <div class="obs-card">
          <div class="obs-icon">⚠️</div>
          <div class="obs-text">
            <div class="obs-name">${observacao.name}</div>
            <div class="obs-note">${observacao.note}</div>
          </div>
          <div class="obs-price">R$${observacao.price}</div>
        </div>
      </div>
    `;
  }

  // REGIÕES ESPECIAIS
  if (filtEspeciais.length && !search) {
    html += `
      <div class="special-section">
        <div class="special-title">Regiões especiais</div>
        <div class="special-cards">
          ${filtEspeciais.map(e => `
            <div class="special-card">
              <div>
                <div class="special-card-name">${e.name}</div>
                <div class="special-card-note">${e.note}</div>
              </div>
              <div class="special-card-price">R$${e.price}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // BAIRROS E REGIÕES
  if (filtered.length) {
    html += `
      <div class="grid-title">${search ? 'Resultados' : 'Bairros e Regiões Atendidas'}</div>
      <div class="price-grid">
        ${filtered.map(b => `
          <div class="price-card ${getTier(b.price)}">
            <div class="card-name">${b.name}</div>
            ${b.price
              ? `<div class="price-tag">R$${b.price}</div>`
              : `<div class="price-indefinido">Consultar</div>`
            }
          </div>
        `).join('')}
      </div>
    `;
  }

  wrapper.innerHTML = html;
}

// Chamado toda vez que o usuário digita na busca
function filterAll() { render(); }

// ===== INICIALIZA =====
render();