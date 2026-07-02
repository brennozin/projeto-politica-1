// Funções dos Modais (Abrir e Fechar)
function openModal(id) {
    document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// Fechar qualquer modal se o utilizador clicar fora da caixa branca
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Lógica do Jogo 1: Quiz Político
function checkQuiz(option) {
    const result = document.getElementById('quizResult');
    result.style.display = 'block';
    result.style.backgroundColor = '#e0f2fe';
    result.style.color = '#0369a1';
    
    if (option === 1) {
        result.innerHTML = "A sua resposta alinha-se mais a visões de <strong>Liberalismo Económico / Direita</strong>, que defendem menor atuação estatal.";
    } else if (option === 2) {
        result.innerHTML = "A sua resposta alinha-se mais à <strong>Social-Democracia / Centro</strong>, equilibrando o mercado livre e o bem-estar social estatal.";
    } else if (option === 3) {
        result.innerHTML = "A sua resposta alinha-se mais ao <strong>Socialismo / Esquerda Coletivista</strong>, priorizando o controlo estatal da economia.";
    }
}

// Lógica do Jogo 2: Fato ou Fake
function checkFact(isTrue) {
    const result = document.getElementById('factResult');
    result.style.display = 'block';
    
    if (!isTrue) {
        result.style.backgroundColor = '#dcfce7';
        result.style.color = '#15803d';
        result.innerHTML = "🎯 Correto! É FAKE. Nas democracias representativas, alterações no calendário eleitoral exigem debates públicos transparentes e alterações constitucionais oficiais. Não existem leis secretas.";
    } else {
        result.style.backgroundColor = '#fee2e2';
        result.style.color = '#b91c1c';
        result.innerHTML = "❌ Incorreto. Esta notícia é FAKE. Qualquer alteração em datas de eleições exige ampla discussão parlamentar e publicação oficial nos diários do Estado.";
    }
}

// Sistema Interativo de Avaliação por Estrelas
function rateStar(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
    document.getElementById('ratingFeedback').innerText = `Obrigado por nos avaliar com ${rating} estrelas!`;
}
