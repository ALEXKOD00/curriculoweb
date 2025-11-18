// Adiciona efeitos interativos ao currículo
document.addEventListener('DOMContentLoaded', function() {
    
    // Atualizar ano atual no footer
    const currentYear = new Date().getFullYear();
    document.getElementById('current-year').textContent = currentYear;
    
    // Animação dos cards ao rolar
    const animateOnScroll = function() {
        const cards = document.querySelectorAll('.card');
        const windowHeight = window.innerHeight;
        
        cards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const animationPoint = windowHeight - 100;
            
            if (cardPosition < animationPoint && !card.classList.contains('animated')) {
                const animationType = card.getAttribute('data-animation') || 'fadeInUp';
                card.classList.add('animated');
                
                // Adicionar delay progressivo para cards
                const index = Array.from(cards).indexOf(card);
                card.style.animationDelay = `${index * 0.1}s`;
            }
        });
    };
    
    // Executar animação ao carregar e ao rolar
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Executar uma vez ao carregar
    
    // Efeito de confirmação ao clicar nos botões de contato
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Adicionar efeito de clique
            this.classList.add('shake');
            setTimeout(() => {
                this.classList.remove('shake');
            }, 500);
            
            // Se for o botão de download
            if (this.id === 'download-btn') {
                e.preventDefault();
                simulateDownload();
            }
        });
    });
    
    // Função para simular download do PDF
    function simulateDownload() {
        showToast('Download do currículo iniciado...');
        
        // Simular tempo de download
        setTimeout(() => {
            showToast('Currículo baixado com sucesso!', 'success');
            
            // Criar um link de download simulado
            const link = document.createElement('a');
            link.href = '#';
            link.download = 'Curriculo_José_Rafael_Assuncao.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }, 1500);
    }
    
    // Função para mostrar notificações toast
    function showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = 'toast show';
        
        // Adicionar classe de tipo se especificado
        if (type === 'success') {
            toast.style.background = 'var(--secondary-color)';
        } else if (type === 'error') {
            toast.style.background = 'var(--accent-color)';
        } else {
            toast.style.background = 'var(--primary-color)';
        }
        
        // Esconder toast após 3 segundos
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // Copiar email para área de transferência
    const emailElement = document.getElementById('copy-email');
    emailElement.addEventListener('click', function() {
        const email = 'rafaellgd285@gmail.com';
        navigator.clipboard.writeText(email).then(() => {
            // Feedback visual
            this.style.background = 'var(--accent-color)';
            this.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                this.style.background = '';
                this.style.transform = '';
            }, 1000);
            
            // Mostrar mensagem de confirmação
            showToast('Email copiado para a área de transferência!', 'success');
        }).catch(err => {
            showToast('Erro ao copiar email', 'error');
            console.error('Erro ao copiar email: ', err);
        });
    });
    
    // Efeito de destaque nas habilidades ao passar o mouse
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Menu mobile interativo
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // Adicionar efeito de clique
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // Upload de foto de perfil (simulação)
    const profilePicture = document.getElementById('profile-picture');
    const profileContainer = document.querySelector('.profile-img-container');
    
    profileContainer.addEventListener('click', function() {
        // Em um caso real, isso abriria um seletor de arquivos
        showToast('Clique para alterar sua foto de perfil');
        
        // Efeito visual
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
    
    // Contador de visitas (simulação)
    let visitCount = localStorage.getItem('visitCount') || 0;
    visitCount++;
    localStorage.setItem('visitCount', visitCount);
    
    // Exibir contador de visitas no console
    console.log(`Esta página foi carregada ${visitCount} vezes`);
    
    // Rolagem suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Adicionar efeito de digitação ao título
    const title = document.querySelector('.typewriter');
    title.style.animation = 'typing 3.5s steps(40, end)';
    
    // Efeito de parallax no header
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('header');
        const rate = scrolled * 0.5;
        
        header.style.transform = `translateY(${rate}px)`;
    });
});