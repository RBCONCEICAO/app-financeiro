// ===== Projects IT - Script Principal =====

// Função para lidar com o botão "Começar Agora"
function handleGetStarted() {
    console.log('Usuário clicou em "Começar Agora"');
    alert('🎉 Bem-vindo ao Projects IT!\n\nEste é um projeto de demonstração.\nAcesse o repositório no GitHub para mais informações!');
}

// Suavizar scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Log de inicialização
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Projects IT carregado com sucesso!');
    console.log('📱 Versão: 1.0.0');
    console.log('🔗 GitHub: https://github.com/RBCONCEICAO/app-financeiro');
});

// Detectar modo escuro (futuro aprimoramento)
function checkDarkMode() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        console.log('Modo escuro detectado');
    }
}

// Monitorar performance
window.addEventListener('load', function() {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⏱️  Tempo de carregamento: ${pageLoadTime}ms`);
    }
});
