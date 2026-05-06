// ===== GERENCIAMENTO DE USUÁRIO =====
class UserProfile {
    constructor() {
        this.username = '';
        this.age = '';
        this.email = '';
        this.primaryColor = '#4418A5';
        this.secondaryColor = '#230D79';
        this.bio = '';
    }

    save() {
        localStorage.setItem('userProfile', JSON.stringify(this));
    }

    load() {
        const saved = localStorage.getItem('userProfile');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(this, data);
            this.applyCustomizations();
        }
    }

    applyCustomizations() {
        document.documentElement.style.setProperty('--color-purple', this.primaryColor);
        document.documentElement.style.setProperty('--color-purple-dark', this.secondaryColor);
    }
}

const userProfile = new UserProfile();

// ===== NAVEGAÇÃO ENTRE TELAS =====
const screens = {
    login: document.getElementById('login-screen'),
    hub: document.getElementById('hub-screen'),
    profile: document.getElementById('profile-screen')
};

function switchScreen(screenName) {
    // Remove active de todas as telas
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });

    // Ativa a tela desejada
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
    }
}

// ===== TELA DE LOGIN =====
const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const authLoginForm = document.getElementById('auth-login-form');
const authUsername = document.getElementById('auth-username');
const authPassword = document.getElementById('auth-password');
const registerForm = document.getElementById('register-form');
const registerUsername = document.getElementById('register-username');
const registerEmail = document.getElementById('register-email');
const authModal = document.getElementById('auth-modal');
const authTitle = document.getElementById('auth-title');
const authLoginPanel = document.getElementById('auth-login-panel');
const authRegisterPanel = document.getElementById('auth-register-panel');

function openAuthWindow(mode = 'login') {
    authModal.classList.remove('hidden');
    if (mode === 'login') {
        authTitle.textContent = 'Entrar';
        authLoginPanel.classList.remove('hidden');
        authRegisterPanel.classList.add('hidden');
    } else {
        authTitle.textContent = 'Criar Conta';
        authLoginPanel.classList.add('hidden');
        authRegisterPanel.classList.remove('hidden');
    }
}

function closeAuthWindow() {
    authModal.classList.add('hidden');
}

document.getElementById('open-auth-window').addEventListener('click', () => openAuthWindow('login'));
document.getElementById('open-register-panel').addEventListener('click', () => openAuthWindow('register'));
document.getElementById('open-login-panel').addEventListener('click', () => openAuthWindow('login'));
document.getElementById('close-auth-window').addEventListener('click', closeAuthWindow);

document.addEventListener('click', (event) => {
    if (event.target === authModal) {
        closeAuthWindow();
    }
});

function performLogin(username) {
    userProfile.username = username;
    userProfile.save();
    document.getElementById('username-display').textContent = username;
    document.getElementById('profile-username').value = username;
    switchScreen('hub');
    closeAuthWindow();
    loginForm.reset();
    authLoginForm.reset();
}

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    if (username.length < 3) {
        alert('Nome de usuário deve ter pelo menos 3 caracteres');
        return;
    }
    performLogin(username);
});

authLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = authUsername.value.trim();
    if (username.length < 3) {
        alert('Nome de usuário deve ter pelo menos 3 caracteres');
        return;
    }
    performLogin(username);
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = registerUsername.value.trim();
    const email = registerEmail.value.trim();

    if (username.length < 3) {
        alert('Nome de usuário deve ter pelo menos 3 caracteres');
        return;
    }
    if (!isValidEmail(email)) {
        alert('Email inválido');
        return;
    }

    userProfile.username = username;
    userProfile.email = email;
    userProfile.save();

    alert('Conta criada com sucesso! Faça login agora.');
    openAuthWindow('login');
    authLoginForm.reset();
    registerForm.reset();
});

// ===== TELA DE HUB - NAVEGAÇÃO =====
const newMusicBtn = document.getElementById('new-music-btn');
const historyBtn = document.getElementById('history-btn');
const recommendationsBtn = document.getElementById('recommendations-btn');

const newMusicSection = document.getElementById('new-music-section');
const historySection = document.getElementById('history-section');
const recommendationsSection = document.getElementById('recommendations-section');
const backButton = document.getElementById('back-to-options');

newMusicBtn.addEventListener('click', () => {
    document.querySelector('.options-grid').classList.add('hidden');
    newMusicSection.classList.add('active');
    newMusicSection.classList.remove('hidden');
    backButton.classList.remove('hidden');
});

historyBtn.addEventListener('click', () => {
    document.querySelector('.options-grid').classList.add('hidden');
    historySection.classList.add('active');
    historySection.classList.remove('hidden');
    backButton.classList.remove('hidden');
});

recommendationsBtn.addEventListener('click', () => {
    document.querySelector('.options-grid').classList.add('hidden');
    recommendationsSection.classList.add('active');
    recommendationsSection.classList.remove('hidden');
    backButton.classList.remove('hidden');
});

backButton.addEventListener('click', () => {
    document.querySelector('.options-grid').classList.remove('hidden');
    newMusicSection.classList.remove('active');
    newMusicSection.classList.add('hidden');
    historySection.classList.remove('active');
    historySection.classList.add('hidden');
    recommendationsSection.classList.remove('active');
    recommendationsSection.classList.add('hidden');
    backButton.classList.add('hidden');
});

// ===== BOTÕES DE NAVEGAÇÃO NA BARRA =====
// Botões Hub
document.getElementById('hub-btn').addEventListener('click', () => {
    document.querySelector('.options-grid').classList.remove('hidden');
    newMusicSection.classList.remove('active');
    newMusicSection.classList.add('hidden');
    historySection.classList.remove('active');
    historySection.classList.add('hidden');
    recommendationsSection.classList.remove('active');
    recommendationsSection.classList.add('hidden');
    backButton.classList.add('hidden');
    switchScreen('hub');
});

// Botões Perfil
document.getElementById('profile-btn').addEventListener('click', () => {
    loadProfileData();
    switchScreen('profile');
});

document.getElementById('hub-btn-profile').addEventListener('click', () => {
    document.querySelector('.options-grid').classList.remove('hidden');
    newMusicSection.classList.remove('active');
    newMusicSection.classList.add('hidden');
    historySection.classList.remove('active');
    historySection.classList.add('hidden');
    recommendationsSection.classList.remove('active');
    recommendationsSection.classList.add('hidden');
    backButton.classList.add('hidden');
    switchScreen('hub');
});

document.getElementById('profile-btn-profile').addEventListener('click', () => {
    loadProfileData();
    switchScreen('profile');
});

// ===== LOGOUT =====
function logout() {
    switchScreen('login');
    usernameInput.focus();
}

document.getElementById('logout-btn').addEventListener('click', logout);
document.getElementById('logout-btn-profile').addEventListener('click', logout);

// ===== TELA DE PERFIL =====
const profileAge = document.getElementById('profile-age');
const profileEmail = document.getElementById('profile-email');
const profileBio = document.getElementById('profile-bio');
const primaryColor = document.getElementById('primary-color');
const secondaryColor = document.getElementById('secondary-color');
const colorValue = document.getElementById('color-value');
const secondaryColorValue = document.getElementById('secondary-color-value');
const bioCounter = document.getElementById('bio-counter');
const saveButton = document.getElementById('save-profile');
const cancelButton = document.getElementById('cancel-profile');
const feedbackMessage = document.getElementById('save-feedback');

// Carrega dados do perfil
function loadProfileData() {
    profileAge.value = userProfile.age;
    profileEmail.value = userProfile.email;
    profileBio.value = userProfile.bio;
    primaryColor.value = userProfile.primaryColor;
    secondaryColor.value = userProfile.secondaryColor;
    colorValue.textContent = userProfile.primaryColor;
    secondaryColorValue.textContent = userProfile.secondaryColor;
    updateBioCounter();
}

// Atualiza display de cores em tempo real
primaryColor.addEventListener('input', (e) => {
    colorValue.textContent = e.target.value;
});

secondaryColor.addEventListener('input', (e) => {
    secondaryColorValue.textContent = e.target.value;
});

// Contador de caracteres da bio
profileBio.addEventListener('input', updateBioCounter);

function updateBioCounter() {
    const count = profileBio.value.length;
    bioCounter.textContent = `${count}/150`;
}

// Salvar alterações do perfil
saveButton.addEventListener('click', () => {
    // Validação
    if (profileAge.value && (profileAge.value < 1 || profileAge.value > 120)) {
        showFeedback('Idade deve estar entre 1 e 120 anos', 'error');
        return;
    }

    if (profileEmail.value && !isValidEmail(profileEmail.value)) {
        showFeedback('Email inválido', 'error');
        return;
    }

    // Atualiza dados
    userProfile.age = profileAge.value;
    userProfile.email = profileEmail.value;
    userProfile.bio = profileBio.value;
    userProfile.primaryColor = primaryColor.value;
    userProfile.secondaryColor = secondaryColor.value;

    // Salva no localStorage
    userProfile.save();

    // Aplica customizações
    userProfile.applyCustomizations();

    showFeedback('Perfil atualizado com sucesso!', 'success');
});

// Cancelar edições
cancelButton.addEventListener('click', () => {
    loadProfileData();
    feedbackMessage.classList.remove('success', 'error');
    feedbackMessage.textContent = '';
});

// Feedback messages
function showFeedback(message, type) {
    feedbackMessage.textContent = message;
    feedbackMessage.classList.remove('success', 'error');
    feedbackMessage.classList.add(type);

    setTimeout(() => {
        feedbackMessage.classList.remove('success', 'error');
    }, 3000);
}

// Validação de email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== INTERAÇÃO COM MÚSICA =====
document.querySelectorAll('.music-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h4').textContent;
        alert(`Tocando: ${title} 🎵`);
    });
});

// ===== INICIALIZAÇÃO =====
window.addEventListener('DOMContentLoaded', () => {
    userProfile.load();
    switchScreen('login');
});
