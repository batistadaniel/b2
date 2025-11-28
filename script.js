function atualizarDataHora() {
    const agora = new Date();

    const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

    const diaSemana = dias[agora.getDay()];
    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();

    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    const dataFormatada = `${diaSemana}, ${dia}/${mes}/${ano}`;
    const horaFormatada = `${horas}:${minutos}:${segundos}`;

    document.getElementById("dataHora").textContent = `${dataFormatada} - ${horaFormatada}`;
}

// Atualiza imediatamente ao carregar
atualizarDataHora();

// Atualiza a cada segundo
setInterval(atualizarDataHora, 1000);


// --------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os <li> que são itens de menu e não o título
    const menuItems = document.querySelectorAll('.menu-item:not(.titulo-menu-item)');
    const headerTitle = document.getElementById('headerTitle');
    
    // 1. Inicializa o estado 'ativo' (Código de inicialização mantido)
    const itemMapa = document.querySelector('.menu-item-ativo');
    if (itemMapa) {
        headerTitle.textContent = itemMapa.querySelector('.descricao-item').textContent;
    }

    // 2. Adiciona o listener de clique
    menuItems.forEach(item => {
        // Anexa o listener ao <li>
        item.addEventListener('click', (event) => {
            
            // --- A SOLUÇÃO ESTÁ AQUI ---

            // 1. Impede a ação padrão do link <a> (evita a navegação/recarregamento)
            event.preventDefault(); 
            
            // event.currentTarget refere-se ao <li> (o elemento onde o listener foi anexado)
            const clickedItem = event.currentTarget; 

            // 2. Remove a classe 'ativo' de todos os itens
            menuItems.forEach(i => i.classList.remove('menu-item-ativo'));

            // 3. Adiciona a classe 'ativo' ao item clicado (o <li>)
            clickedItem.classList.add('menu-item-ativo');

            // 4. Atualiza o título do header
            const titleText = clickedItem.querySelector('.descricao-item').textContent;
            headerTitle.textContent = titleText;
        });
    });
});