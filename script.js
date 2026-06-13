document.addEventListener("DOMContentLoaded", function() {
    
    // --- Mapeamento das Telas Principais ---
    const telaBoasVindas = document.getElementById("tela-boas-vindas");
    const conteudoPrincipal = document.getElementById("conteudo-principal");
    
    // --- Mapeamento dos Slides Internos ---
    const secaoVantagens = document.getElementById("secao-vantagens");
    const secaoQuiz = document.getElementById("secao-quiz");
    const secaoImportanciaPlantacao = document.getElementById("secao-importancia-plantacao"); 
    const secaoJogoPlantacao = document.getElementById("secao-jogo-plantacao");
    const secaoCuidadosLavoura = document.getElementById("secao-cuidados-lavoura");
    const secaoJogoPragas = document.getElementById("secao-jogo-pragas");
    const secaoImportanciaColheita = document.getElementById("secao-importancia-colheita"); 
    const secaoJogoTrigo = document.getElementById("secao-jogo-trigo");
    const secaoConclusao = document.getElementById("secao-conclusao");

    // --- Botões de Transição (Avançar) ---
    const btnEntrar = document.getElementById("btn-entrar");
    const btnProximo = document.getElementById("btn-proximo");
    const btnQuizProximo = document.getElementById("btn-quiz-proximo");
    const btnImportanciaProximo = document.getElementById("btn-importancia-proximo"); 
    const btnJogoPlantacaoProximo = document.getElementById("btn-jogo-plantacao-proximo");
    const btnCuidadosProximo = document.getElementById("btn-cuidados-proximo");
    const btnJogoPragasProximo = document.getElementById("btn-jogo-pragas-proximo");
    const btnImportanciaColheitaProximo = document.getElementById("btn-importancia-colheita-proximo"); 
    const btnTrigoProximo = document.getElementById("btn-trigo-proximo");
    const btnFinalizarProjeto = document.getElementById("btn-finalizar-projeto");

    // --- Botões de Transição (Voltar) ---
    const btnVantagensVoltar = document.getElementById("btn-vantagens-voltar");
    const btnQuizVoltar = document.getElementById("btn-quiz-voltar");
    const btnImportanciaVoltar = document.getElementById("btn-importancia-voltar"); 
    const btnPlantacaoVoltar = document.getElementById("btn-plantacao-voltar");
    const btnCuidadosVoltar = document.getElementById("btn-cuidados-voltar");
    const btnPragasVoltar = document.getElementById("btn-pragas-voltar");
    const btnImportanciaColheitaVoltar = document.getElementById("btn-importancia-colheita-voltar"); 
    const btnTrigoVoltar = document.getElementById("btn-trigo-voltar");
    const btnConclusaoVoltar = document.getElementById("btn-conclusao-voltar");

    // 1. Ação do Botão INICIAR
    if (btnEntrar && telaBoasVindas && conteudoPrincipal) {
        btnEntrar.addEventListener("click", function() {
            telaBoasVindas.classList.add("esconder-tela");
            conteudoPrincipal.classList.remove("esconder-tela");
            
            secaoVantagens.classList.remove("esconder-tela");
            secaoQuiz.classList.add("esconder-tela");
            secaoImportanciaPlantacao.classList.add("esconder-tela"); 
            secaoJogoPlantacao.classList.add("esconder-tela");
            secaoCuidadosLavoura.classList.add("esconder-tela");
            secaoJogoPragas.classList.add("esconder-tela");
            secaoImportanciaColheita.classList.add("esconder-tela"); 
            secaoJogoTrigo.classList.add("esconder-tela");
            secaoConclusao.classList.add("esconder-tela");
            
            window.scrollTo(0, 0);
        });
    }

    // --- LÓGICA DE AVANÇO ---

    if (btnProximo && secaoVantagens && secaoQuiz) {
        btnProximo.addEventListener("click", function() {
            secaoVantagens.classList.add("esconder-tela");
            secaoQuiz.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    // ALTERADO: Quiz agora vai direto para Importância da Plantação
    if (btnQuizProximo && secaoQuiz && secaoImportanciaPlantacao) {
        btnQuizProximo.addEventListener("click", function() {
            secaoQuiz.classList.add("esconder-tela");
            secaoImportanciaPlantacao.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnImportanciaProximo && secaoImportanciaPlantacao && secaoJogoPlantacao) {
        btnImportanciaProximo.addEventListener("click", function() {
            secaoImportanciaPlantacao.classList.add("esconder-tela");
            secaoJogoPlantacao.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnJogoPlantacaoProximo && secaoJogoPlantacao && secaoCuidadosLavoura) {
        btnJogoPlantacaoProximo.addEventListener("click", function() {
            secaoJogoPlantacao.classList.add("esconder-tela");
            secaoCuidadosLavoura.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnCuidadosProximo && secaoCuidadosLavoura && secaoJogoPragas) {
        btnCuidadosProximo.addEventListener("click", function() {
            secaoCuidadosLavoura.classList.add("esconder-tela");
            secaoJogoPragas.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnJogoPragasProximo && secaoJogoPragas && secaoImportanciaColheita) {
        btnJogoPragasProximo.addEventListener("click", function() {
            secaoJogoPragas.classList.add("esconder-tela");
            secaoImportanciaColheita.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnImportanciaColheitaProximo && secaoImportanciaColheita && secaoJogoTrigo) {
        btnImportanciaColheitaProximo.addEventListener("click", function() {
            secaoImportanciaColheita.classList.add("esconder-tela");
            secaoJogoTrigo.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnTrigoProximo && secaoJogoTrigo && secaoConclusao) {
        btnTrigoProximo.addEventListener("click", function() {
            secaoJogoTrigo.classList.add("esconder-tela");
            secaoConclusao.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    // --- LÓGICA DE RETORNO (VOLTAR) ---

    if (btnVantagensVoltar && telaBoasVindas && conteudoPrincipal) {
        btnVantagensVoltar.addEventListener("click", function() {
            conteudoPrincipal.classList.add("esconder-tela");
            telaBoasVindas.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnQuizVoltar && secaoQuiz && secaoVantagens) {
        btnQuizVoltar.addEventListener("click", function() {
            secaoQuiz.classList.add("esconder-tela");
            secaoVantagens.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    // ALTERADO: Importância volta para o Quiz
    if (btnImportanciaVoltar && secaoImportanciaPlantacao && secaoQuiz) {
        btnImportanciaVoltar.addEventListener("click", function() {
            secaoImportanciaPlantacao.classList.add("esconder-tela");
            secaoQuiz.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnPlantacaoVoltar && secaoJogoPlantacao && secaoImportanciaPlantacao) {
        btnPlantacaoVoltar.addEventListener("click", function() {
            finalizarJogoPlantacao();
            secaoJogoPlantacao.classList.add("esconder-tela");
            secaoImportanciaPlantacao.classList.remove("esconder-tela"); 
            window.scrollTo(0, 0);
        });
    }

    if (btnCuidadosVoltar && secaoCuidadosLavoura && secaoJogoPlantacao) {
        btnCuidadosVoltar.addEventListener("click", function() {
            secaoCuidadosLavoura.classList.add("esconder-tela");
            secaoJogoPlantacao.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnPragasVoltar && secaoJogoPragas && secaoCuidadosLavoura) {
        btnPragasVoltar.addEventListener("click", function() {
            finalizarJogoPragas(false);
            secaoJogoPragas.classList.add("esconder-tela");
            secaoCuidadosLavoura.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnImportanciaColheitaVoltar && secaoImportanciaColheita && secaoJogoPragas) {
        btnImportanciaColheitaVoltar.addEventListener("click", function() {
            secaoImportanciaColheita.classList.add("esconder-tela");
            secaoJogoPragas.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnTrigoVoltar && secaoJogoTrigo && secaoImportanciaColheita) {
        btnTrigoVoltar.addEventListener("click", function() {
            finalizarJogoTrigo();
            secaoJogoTrigo.classList.add("esconder-tela");
            secaoImportanciaColheita.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnConclusaoVoltar && secaoConclusao && secaoJogoTrigo) {
        btnConclusaoVoltar.addEventListener("click", function() {
            secaoConclusao.classList.add("esconder-tela");
            secaoJogoTrigo.classList.remove("esconder-tela");
            window.scrollTo(0, 0);
        });
    }

    if (btnFinalizarProjeto) {
        btnFinalizarProjeto.addEventListener("click", function() {
            window.location.reload();
        });
    }

    // --- Interatividade dos Cards de Vantagens ---
    const cardsVantagens = document.querySelectorAll(".card-vantagem");
    cardsVantagens.forEach(card => {
        card.addEventListener("click", function() {
            this.classList.toggle("ativo");
        });
    });

    // --- Lógica do Quiz (Mínimo de 3 Acertos) ---
    const btnEnviarQuiz = document.getElementById("btn-enviar-quiz");
    const resultadoQuiz = document.getElementById("resultado-quiz");

    if (btnEnviarQuiz && resultadoQuiz) {
        btnEnviarQuiz.addEventListener("click", function() {
            const respostasCorretas = { q1: "B", q2: "A", q3: "A", q4: "B" };
            let acertos = 0;
            
            for (let i = 1; i <= 4; i++) {
                const opcaoSelecionada = document.querySelector(`input[name="q${i}"]:checked`);
                if (opcaoSelecionada && opcaoSelecionada.value === respostasCorretas[`q${i}`]) {
                    acertos++;
                }
            }
            
            resultadoQuiz.classList.remove("esconder-tela");
            resultadoQuiz.style.display = "block";
            
            if (acertos >= 3) {
                resultadoQuiz.innerHTML = `🎉 Excelente! Você acertou ${acertos} de 4 questões. Demonstrou ótima percepção sustentável! Avanço liberado.`;
                resultadoQuiz.style.color = "#15803d";
                if (btnQuizProximo) btnQuizProximo.classList.remove("esconder-tela");
            } else {
                resultadoQuiz.innerHTML = `⚠️ Você acertou ${acertos} de 4 questões. É necessário acertar pelo menos 3 para compreender bem as bases do agro sustentável e avançar!`;
                resultadoQuiz.style.color = "#b45309";
                if (btnQuizProximo) btnQuizProximo.classList.add("esconder-tela");
            }
        });
    }

    // --- Lógica do Jogo de Plantação Rápida ---
    const btnComecarJogo = document.getElementById("btn-comecar-jogo");
    const overlayInicio = document.getElementById("overlay-inicio-jogo");
    const campoJogo = document.getElementById("campo-jogo");
    const txtTempo = document.getElementById("tempo-jogo");
    const txtPontos = document.getElementById("pontos-jogo");
    const resultadoFinalJogo = document.getElementById("resultado-final-jogo");

    let pontuacao = 0;
    let tempoRestante = 20;
    let jogoAtivo = false;
    let cronometroPlantio;

    if (btnComecarJogo) {
        btnComecarJogo.addEventListener("click", iniciarJogoPlantacao);
    }

    function iniciarJogoPlantacao() {
        pontuacao = 0;
        tempoRestante = 20;
        jogoAtivo = true;
        txtPontos.textContent = pontuacao;
        txtTempo.textContent = tempoRestante;
        if (overlayInicio) overlayInicio.style.display = "none";
        if (resultadoFinalJogo) {
            resultadoFinalJogo.classList.add("esconder-tela");
            resultadoFinalJogo.style.display = "none";
        }
        if (btnJogoPlantacaoProximo) btnJogoPlantacaoProximo.classList.add("esconder-tela");

        const sementesAntigas = campoJogo.querySelectorAll(".semente-interativa");
        sementesAntigas.forEach(s => s.remove());

        cronometroPlantio = setInterval(() => {
            tempoRestante--;
            txtTempo.textContent = tempoRestante;
            if (tempoRestante <= 0) {
                finalizarJogoPlantacao();
            }
        }, 1000);

        spawnSemente();
    }

    function spawnSemente() {
        if (!jogoAtivo) return;
        const semente = document.createElement("div");
        semente.classList.add("semente-interativa");
        semente.textContent = "🫘";

        const larguraCampo = campoJogo.clientWidth - 40;
        const alturaCampo = campoJogo.clientHeight - 40;
        
        semente.style.left = Math.max(10, Math.random() * larguraCampo) + "px";
        semente.style.top = Math.max(10, Math.random() * alturaCampo) + "px";

        semente.addEventListener("click", function() {
            if (!jogoAtivo) return;
            pontuacao++;
            txtPontos.textContent = pontuacao;
            this.textContent = "🌱";
            this.style.pointerEvents = "none";
            setTimeout(() => this.remove(), 400);
            spawnSemente();
        });

        campoJogo.appendChild(semente);
    }

    function finalizarJogoPlantacao() {
        jogoAtivo = false;
        clearInterval(cronometroPlantio);
        const sementesRestantes = campoJogo.querySelectorAll(".semente-interativa");
        sementesRestantes.forEach(s => s.remove());

        if (overlayInicio) {
            overlayInicio.style.display = "flex";
            btnComecarJogo.textContent = "Plantar Novamente ⟳";
        }
        if (btnJogoPlantacaoProximo) btnJogoPlantacaoProximo.classList.remove("esconder-tela");
        
        if (resultadoFinalJogo) {
            resultadoFinalJogo.classList.remove("esconder-tela");
            resultadoFinalJogo.style.display = "block";
            let avaliacaoAgro = "";
            if (pontuacao >= 15) {
                avaliacaoAgro = "🚜 Espetacular! Sua agilidade expandiu a área verde da fazenda de forma produtiva!";
            } else {
                avaliacaoAgro = "🌱 Bom trabalho! Pratique um pouco mais para agilizar a expansão do seu plantio.";
            }
            resultadoFinalJogo.innerHTML = `<h3>Fim do Tempo!</h3><p>Você conseguiu plantar <strong>${pontuacao}</strong> sementes de forma ágil!</p><p>${avaliacaoAgro}</p>`;
        }
    }

    // --- JOGO DE DEFESA CONTRA PRAGAS ---
    const btnComecarPragas = document.getElementById("btn-comecar-pragas");
    const overlayPragas = document.getElementById("overlay-inicio-pragas");
    const campoPragas = document.getElementById("campo-pragas");
    const txtTempoPragas = document.getElementById("tempo-pragas");
    const txtPontosPragas = document.getElementById("pontos-pragas");
    const resultadoFinalPragas = document.getElementById("resultado-final-pragas");
    const sementeCentral = document.getElementById("semente-central");

    let pontosPragas = 0;
    let tempoPragas = 20;
    let jogoPragasAtivo = false;
    let cronometroPragas;
    let geradorPragas;
    let loopVerificacaoColisao;

    if (btnComecarPragas) {
        btnComecarPragas.addEventListener("click", iniciarJogoPragas);
    }

    function iniciarJogoPragas() {
        pontosPragas = 0;
        tempoPragas = 20;
        jogoPragasAtivo = true;
        txtPontosPragas.textContent = pontosPragas;
        txtTempoPragas.textContent = tempoPragas;
        if (overlayPragas) overlayPragas.style.display = "none";
        if (resultadoFinalPragas) {
            resultadoFinalPragas.classList.add("esconder-tela");
            resultadoFinalPragas.style.display = "none";
        }
        if (sementeCentral) sementeCentral.innerHTML = "🌱";
        if (btnJogoPragasProximo) btnJogoPragasProximo.classList.add("esconder-tela");

        const pragasAtuais = campoPragas.querySelectorAll(".praga-alvo");
        pragasAtuais.forEach(p => p.remove());

        cronometroPragas = setInterval(() => {
            tempoPragas--;
            txtTempoPragas.textContent = tempoPragas;
            if (tempoPragas <= 0) {
                finalizarJogoPragas(true);
            }
        }, 1000);

        geradorPragas = setInterval(spawnPraga, 900);
        loopVerificacaoColisao = setInterval(verificarInvasao, 100);
    }

    function spawnPraga() {
        if (!jogoPragasAtivo) return;
        const praga = document.createElement("div");
        praga.classList.add("praga-alvo");
        praga.textContent = "🐛";

        const posicoesBorda = [
            { left: Math.random() * campoPragas.clientWidth, top: 0 },
            { left: Math.random() * campoPragas.clientWidth, top: campoPragas.clientHeight - 30 },
            { left: 0, top: Math.random() * campoPragas.clientHeight },
            { left: campoPragas.clientWidth - 30, top: Math.random() * campoPragas.clientHeight }
        ];
        const bordaEscolhida = posicoesBorda[Math.floor(Math.random() * posicoesBorda.length)];
        
        praga.style.left = bordaEscolhida.left + "px";
        praga.style.top = bordaEscolhida.top + "px";

        praga.addEventListener("click", function() {
            if (!jogoPragasAtivo) return;
            pontosPragas++;
            txtPontosPragas.textContent = pontosPragas;
            this.textContent = "💥";
            this.style.pointerEvents = "none";
            setTimeout(() => this.remove(), 200);
        });

        campoPragas.appendChild(praga);

        const centroX = campoPragas.clientWidth / 2;
        const centroY = campoPragas.clientHeight / 2;
        const velocidadeBase = 2.5 + Math.random() * 2;
        let posX = bordaEscolhida.left;
        let posY = bordaEscolhida.top;

        const moverPraga = setInterval(() => {
            if (!jogoPragasAtivo) {
                clearInterval(moverPraga);
                return;
            }
            const dx = centroX - posX;
            const dy = centroY - posY;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if (dist > 15) {
                posX += (dx / dist) * velocidadeBase;
                posY += (dy / dist) * velocidadeBase;
                praga.style.left = posX + "px";
                praga.style.top = posY + "px";
            } else {
                clearInterval(moverPraga);
            }
        }, 40);
    }

    function verificarInvasao() {
        if (!sementeCentral || !jogoPragasAtivo) return;
        const rectSemente = sementeCentral.getBoundingClientRect();
        const pragas = campoPragas.querySelectorAll(".praga-alvo");

        pragas.forEach(praga => {
            const rectPraga = praga.getBoundingClientRect();
            const sementeX = rectSemente.left + rectSemente.width / 2;
            const sementeY = rectSemente.top + rectSemente.height / 2;
            const pragaX = rectPraga.left + rectPraga.width / 2;
            const pragaY = rectPraga.top + rectPraga.height / 2;

            const distancia = Math.sqrt(Math.pow(pragaX - sementeX, 2) + Math.pow(pragaY - sementeY, 2));
            if (distancia < (rectSemente.width / 2 + rectPraga.width / 4)) {
                finalizarJogoPragas(false);
            }
        });
    }

    function finalizarJogoPragas(vitoria) {
        jogoPragasAtivo = false;
        clearInterval(cronometroPragas);
        clearInterval(geradorPragas);
        clearInterval(loopVerificacaoColisao);

        const pragasRestantes = campoPragas.querySelectorAll(".praga-alvo");
        pragasRestantes.forEach(p => p.remove());

        if (overlayPragas) {
            overlayPragas.style.display = "flex";
            btnComecarPragas.textContent = "Tentar Novamente ⟳";
        }
        if (btnJogoPragasProximo) btnJogoPragasProximo.classList.remove("esconder-tela");

        if (resultadoFinalPragas) {
            resultadoFinalPragas.classList.remove("esconder-tela");
            resultadoFinalPragas.style.display = "block";
            if (vitoria) {
                if (sementeCentral) sementeCentral.innerHTML = "🌳";
                resultadoFinalPragas.innerHTML = `<h3>🌾 Lavoura Protegida!</h3><p>Parabéns! Você defendeu a plantação com sucesso e eliminou <strong>${pontosPragas}</strong> pragas sem deixar nenhuma passar!</p>`;
                resultadoFinalPragas.style.backgroundColor = "#ebf5f0";
                resultadoFinalPragas.style.borderColor = "#2c7a5f";
                resultadoFinalPragas.style.color = "#1b4d3e";
            } else {
                if (sementeCentral) sementeCentral.innerHTML = "🍂";
                resultadoFinalPragas.innerHTML = `<h3>❌ A Lavoura foi Invadida!</h3><p>Uma praga alcançou o broto central antes do tempo acabar! Use o manejo integrado de pragas e tente proteger novamente.</p>`;
                resultadoFinalPragas.style.backgroundColor = "#fef2f2";
                resultadoFinalPragas.style.borderColor = "#fca5a5";
                resultadoFinalPragas.style.color = "#991b1b";
            }
        }
    }

    // --- JOGO SELETIVO DA SAFRA (TRIGO) ---
    const btnComecarTrigo = document.getElementById("btn-comecar-trigo");
    const overlayTrigo = document.getElementById("overlay-inicio-trigo");
    const campoTrigo = document.getElementById("campo-trigo");
    const txtTempoTrigo = document.getElementById("tempo-trigo");
    const txtPontosTrigo = document.getElementById("pontos-trigo");
    const resultadoFinalTrigo = document.getElementById("resultado-final-trigo");

    let pontosTrigo = 0;
    let tempoTrigo = 20;
    let jogoTrigoAtivo = false;
    let cronometroTrigo;
    let geradorTrigo;

    if (btnComecarTrigo) {
        btnComecarTrigo.addEventListener("click", iniciarJogoTrigo);
    }

    function iniciarJogoTrigo() {
        pontosTrigo = 0;
        tempoTrigo = 20;
        jogoTrigoAtivo = true;
        txtPontosTrigo.textContent = pontosTrigo;
        txtTempoTrigo.textContent = tempoTrigo;
        if (overlayTrigo) overlayTrigo.style.display = "none";
        if (resultadoFinalTrigo) {
            resultadoFinalTrigo.classList.add("esconder-tela");
            resultadoFinalTrigo.style.display = "none";
        }
        if (btnTrigoProximo) btnTrigoProximo.classList.add("esconder-tela");

        const ramasAntigas = campoTrigo.querySelectorAll(".rama-trigo");
        ramasAntigas.forEach(r => r.remove());

        cronometroTrigo = setInterval(() => {
            tempoTrigo--;
            txtTempoTrigo.textContent = tempoTrigo;
            if (tempoTrigo <= 0) {
                finalizarJogoTrigo();
            }
        }, 1000);

        geradorTrigo = setInterval(spawnRamaTrigo, 650);
    }

    function spawnRamaTrigo() {
        if (!jogoTrigoAtivo) return;
        const rama = document.createElement("div");
        rama.classList.add("rama-trigo");

        const tipoAleatorio = Math.random();
        if (tipoAleatorio > 0.35) {
            rama.textContent = "🌾";
            rama.setAttribute("data-tipo", "maduro");
        } else {
            rama.textContent = "🌱";
            rama.setAttribute("data-tipo", "verde");
        }

        const larguraMaxima = campoTrigo.clientWidth - 40;
        rama.style.left = Math.max(10, Math.random() * larguraMaxima) + "px";
        rama.style.top = "-40px";

        rama.addEventListener("click", function() {
            if (!jogoTrigoAtivo) return;
            const tipo = this.getAttribute("data-tipo");
            if (tipo === "maduro") {
                pontosTrigo += 2;
                this.textContent = "✨";
            } else {
                pontosTrigo = Math.max(0, pontosTrigo - 3);
                this.textContent = "❌";
            }
            txtPontosTrigo.textContent = pontosTrigo;
            this.style.pointerEvents = "none";
            setTimeout(() => this.remove(), 250);
        });

        campoTrigo.appendChild(rama);

        const velocidadeQueda = 2 + Math.random() * 2.5;
        rama.style.transition = `top ${velocidadeQueda}s linear`;
        setTimeout(() => {
            rama.style.top = campoTrigo.clientHeight + "px";
        }, 20);

        setTimeout(() => {
            if (rama.parentNode === campoTrigo) {
                rama.remove();
            }
        }, velocidadeQueda * 1000);
    }

    function finalizarJogoTrigo() {
        jogoAtivo = false;
        clearInterval(cronometroTrigo);
        clearInterval(geradorTrigo);

        const ramasRestantes = campoTrigo.querySelectorAll(".rama-trigo");
        ramasRestantes.forEach(r => r.remove());

        if (overlayTrigo) {
            overlayTrigo.style.display = "flex";
            btnComecarTrigo.textContent = "Colher Novamente ⟳";
        }
        if (btnTrigoProximo) btnTrigoProximo.classList.remove("esconder-tela");

        let feedbackTrigo = "";
        if (pontosTrigo >= 35) {
            feedbackTrigo = "🌾 Espetacular! Seus reflexos são excelentes e as sacas estão cheias do melhor trigo. Qualidade máxima de mercado!";
            if (resultadoFinalTrigo) {
                resultadoFinalTrigo.style.color = "#1b4d3e";
                resultadoFinalTrigo.style.backgroundColor = "#ebf5f0";
            }
        } else if (pontosTrigo >= 15) {
            feedbackTrigo = "🚜 Boa colheita! Você conseguiu separar bem os trigos maduros na maior parte do tempo durante a descida da safra.";
            if (resultadoFinalTrigo) {
                resultadoFinalTrigo.style.color = "#1e3a8a";
                resultadoFinalTrigo.style.backgroundColor = "#e0f2fe";
            }
        } else {
            feedbackTrigo = "🌱 Atenção ao ponto de maturação! Colher trigos verdes ou deixar os maduros caírem reduz o rendimento da propriedade. Tente outra vez!";
            if (resultadoFinalTrigo) {
                resultadoFinalTrigo.style.color = "#b45309";
                resultadoFinalTrigo.style.backgroundColor = "#fef3c7";
            }
        }

        if (resultadoFinalTrigo) {
            resultadoFinalTrigo.classList.remove("esconder-tela");
            resultadoFinalTrigo.style.display = "block";
            resultadoFinalTrigo.innerHTML = `<h3>Fim da Safra!</h3><p>Sua colheita rendeu <strong>${pontosTrigo}</strong> sacas líquidas!</p><p>${feedbackTrigo}</p>`;
        }
    }
});