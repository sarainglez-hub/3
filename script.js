const container = document.getElementById('container-hp');
let personagens = [];

// Função que chama a HP-API
async function buscarPersonagensHP() {
    const resposta = await fetch('https://hp-api.onrender.com/api/characters');
    const dados = await resposta.json();
    
    // Filtra apenas os personagens que têm foto cadastrada na API
    personagens = dados.filter(p => p.image !== '');
    renderizar(personagens);
}

function renderizar(lista) {
    container.innerHTML = '';
    lista.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>Casa: ${p.house || 'Sem casa'}</p>
            <p>Ator: ${p.actor || 'Desconhecido'}</p>
        `;
        container.appendChild(card);
    });
}

function filtrarCasa(casa) {
    if (casa === 'all') {
        renderizar(personagens);
    } else {
        const filtrados = personagens.filter(p => p.house === casa);
        renderizar(filtrados);
    }
}

buscarPersonagensHP();