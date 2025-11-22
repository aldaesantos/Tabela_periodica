// Variáveis Globais
const tabelaGrid = document.getElementById('tabela-grid');
const lantanideosGrid = document.getElementById('lantanideos-grid');
const actinideosGrid = document.getElementById('actinideos-grid');
const pecasElementos = document.getElementById('pecas-elementos');
const cronometroDisplay = document.getElementById('cronometro');

let tempo = 0;
let cronometroInterval;

// --- 1. FUNÇÕES DE INICIALIZAÇÃO ---

/**
 * Monta o layout da Tabela Periódica, criando as células vazias.
 */
function montarTabelaGrid() {
    // A Tabela Padrão tem 7 Períodos (linhas) e 18 Grupos (colunas)
    for (let p = 1; p <= 7; p++) {
        for (let g = 1; g <= 18; g++) {
            // Cria a célula (div) para cada posição
            const celula = document.createElement('div');
            celula.classList.add('celula-vazia');

            // Armazena as coordenadas esperadas para o acerto
            celula.dataset.grupo = g;
            celula.dataset.periodo = p;
            
            // Adiciona um listener para a funcionalidade de soltar a peça
            celula.addEventListener('dragover', permitirDrop);
            celula.addEventListener('drop', verificarAcerto);

            // Regras de Espaços Vazios na Tabela Padrão:
            let isVazia = false;

            // Espaço vazio no Período 1 (entre H e He)
            if (p === 1 && g >= 2 && g <= 17) {
                isVazia = true;
            }
            // Espaços vazios nos Períodos 2 e 3 (Grupos 3 a 12)
            else if ((p === 2 || p === 3) && g >= 3 && g <= 12) {
                isVazia = true;
            }
            // Linha dos Lantanídeos/Actinídeos (Períodos 6 e 7, Grupo 3)
            else if ((p === 6 || p === 7) && g === 3) {
                // Estas células serão usadas para indicar a série, mas não serão jogáveis
                celula.innerHTML = p === 6 ? '57-71' : '89-103';
                celula.style.backgroundColor = '#ddd';
                celula.style.fontSize = '0.7em';
            }

            if (isVazia) {
                celula.dataset.vazia = true; // Para estilização no CSS
                celula.style.height = '60px'; // Mantém a altura
            }

            tabelaGrid.appendChild(celula);
        }
    }
    
    // Monta as linhas dos Lantanídeos e Actinídeos (separadas visualmente)
    montarLinhasInferiores();
}

/**
 * Monta as células vazias para as linhas dos Lantanídeos e Actinídeos.
 */
function montarLinhasInferiores() {
    // Laços de 15 colunas para Lantanídeos (período 6, n_atômico 58 a 71)
    // E Actinídeos (período 7, n_atômico 90 a 103)
    
    for (let i = 0; i < 15; i++) {
        // Lantanídeos (a partir do 58)
        const laCel = criarCelulaInferior(58 + i, 6);
        lantanideosGrid.appendChild(laCel);

        // Actinídeos (a partir do 90)
        const acCel = criarCelulaInferior(90 + i, 7);
        actinideosGrid.appendChild(acCel);
    }
}

/**
 * Função auxiliar para criar células de arrastar/soltar nas linhas inferiores.
 */
function criarCelulaInferior(numeroAtomico, periodo) {
    const celula = document.createElement('div');
    celula.classList.add('celula-vazia');
    // Nota: O grupo é 3, mas vamos usar o número atómico para a verificação
    celula.dataset.numeroAtomico = numeroAtomico; 
    celula.dataset.periodo = periodo;

    celula.addEventListener('dragover', permitirDrop);
    celula.addEventListener('drop', verificarAcerto);

    return celula;
}


/**
 * Cria as peças dos elementos para serem arrastadas.
 */
function gerarPecasElementos() {
    // Filtra apenas os elementos que não são lantanídeos/actinídeos 
    // ou os elementos 57 e 89 que já estão na tabela principal.
    const elementosParaPecas = elementos_tabela_periodica.filter(e => 
        (e.numero_atomico >= 1 && e.numero_atomico <= 56) ||
        (e.numero_atomico >= 72 && e.numero_atomico <= 88) ||
        (e.numero_atomico >= 104 && e.numero_atomico <= 118) ||
        (e.numero_atomico >= 58 && e.numero_atomico <= 71) ||
        (e.numero_atomico >= 90 && e.numero_atomico <= 103)
    );

    // Embaralha os elementos para que o jogo seja diferente a cada vez
    elementosParaPecas.sort(() => Math.random() - 0.5);

    elementosParaPecas.forEach(elemento => {
        const peca = document.createElement('div');
        peca.classList.add('elemento-peca');
        peca.setAttribute('draggable', true);
        
        // Armazenar os dados do elemento na peça para a verificação
        peca.dataset.simbolo = elemento.simbolo;
        peca.dataset.grupo = elemento.grupo;
        peca.dataset.periodo = elemento.periodo;
        peca.dataset.numeroAtomico = elemento.numero_atomico; // Útil para Lantanídeos/Actinídeos
        peca.dataset.familia = elemento.familia.replace(/\s/g, '-'); // Para o CSS

        // Conteúdo da peça (Modo Símbolo por padrão)
        peca.innerHTML = `<span class="numero-atomico">${elemento.numero_atomico}</span>
                          <span class="simbolo">${elemento.simbolo}</span>`;

        // Adiciona listeners para o arrasto
        peca.addEventListener('dragstart', iniciarArrasto);

        pecasElementos.appendChild(peca);
    });

    // Chama a função para aplicar as cores com base na família
    aplicarCoresPorFamilia();
}

// --- 2. LÓGICA DE DRAG-AND-DROP ---

function iniciarArrasto(e) {
    // Armazena o SÍMBOLO da peça que está sendo arrastada
    e.dataTransfer.setData('text/plain', e.target.dataset.simbolo);
    e.dataTransfer.effectAllowed = 'move';
    e.target.classList.add('dragging');
}

function permitirDrop(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function verificarAcerto(e) {
    e.preventDefault();
    
    const simboloArrastado = e.dataTransfer.getData('text/plain');
    const pecaArrastada = document.querySelector(`.elemento-peca[data-simbolo="${simboloArrastado}"]`);
    
    if (!pecaArrastada) return;

    // A célula onde a peça foi solta
    const celulaAlvo = e.target.closest('.celula-vazia');
    
    // Obtém as propriedades esperadas da célula alvo
    const grupoEsperado = celulaAlvo.dataset.grupo;
    const periodoEsperado = celulaAlvo.dataset.periodo;
    const numAtomicoEsperado = celulaAlvo.dataset.numeroAtomico;

    // Obtém as propriedades reais da peça arrastada
    const grupoPeca = pecaArrastada.dataset.grupo;
    const periodoPeca = pecaArrastada.dataset.periodo;
    const numAtomicoPeca = pecaArrastada.dataset.numeroAtomico;

    let acerto = false;

    // 1. Verificação da Tabela Principal
    if (!numAtomicoEsperado) { // Se não for uma célula das linhas inferiores
        if (grupoPeca === grupoEsperado && periodoPeca === periodoEsperado) {
            acerto = true;
        }
    } 
    // 2. Verificação das Linhas Inferiores (Lantanídeos/Actinídeos)
    else {
        if (numAtomicoPeca === numAtomicoEsperado && periodoPeca === periodoEsperado) {
            acerto = true;
        }
    }

    if (acerto) {
        // Remove a peça da área de elementos
        pecasElementos.removeChild(pecaArrastada);
        
        // Fixa a peça na célula
        celulaAlvo.innerHTML = pecaArrastada.innerHTML; // Copia o conteúdo da peça
        celulaAlvo.classList.add('acertado', pecaArrastada.dataset.familia);
        celulaAlvo.classList.remove('celula-vazia');

        // Impede que outra peça seja colocada aqui
        celulaAlvo.removeEventListener('drop', verificarAcerto);
        celulaAlvo.removeEventListener('dragover', permitirDrop);

        // Verifica se o jogo terminou
        verificarFimDeJogo();
    } else {
        // Feedback de erro (pode adicionar um estilo CSS de piscar em vermelho)
        celulaAlvo.style.backgroundColor = 'red';
        setTimeout(() => {
            celulaAlvo.style.backgroundColor = '#fff';
        }, 300);
    }
    
    pecaArrastada.classList.remove('dragging');
}

/**
 * Verifica se todas as peças foram colocadas.
 */
function verificarFimDeJogo() {
    const pecasRestantes = document.querySelectorAll('#pecas-elementos .elemento-peca').length;
    if (pecasRestantes === 0) {
        clearInterval(cronometroInterval);
        alert(`Parabéns! Você montou a Tabela Periódica em ${cronometroDisplay.textContent}!`);
    }
}


// --- 3. FUNÇÕES DE SUPORTE E ESTILO ---

/**
 * Inicia o cronómetro do jogo.
 */
function iniciarCronometro() {
    cronometroInterval = setInterval(() => {
        tempo++;
        const minutos = String(Math.floor(tempo / 60)).padStart(2, '0');
        const segundos = String(tempo % 60).padStart(2, '0');
        cronometroDisplay.textContent = `${minutos}:${segundos}`;
    }, 1000);
}

/**
 * Adiciona classes de cor baseadas na família química (para estilização CSS).
 */
function aplicarCoresPorFamilia() {
    // Obtém todas as peças e adiciona a classe correspondente ao CSS
    const pecas = document.querySelectorAll('.elemento-peca');
    pecas.forEach(peca => {
        // A família já foi formatada com traços no GerarPecasElementos
        peca.classList.add(peca.dataset.familia);
    });
}

// --- INICIA O JOGO ---
function iniciarJogo() {
    montarTabelaGrid();
    gerarPecasElementos();
    iniciarCronometro();
}

// Inicia o jogo quando a página carrega
document.addEventListener('DOMContentLoaded', iniciarJogo);
