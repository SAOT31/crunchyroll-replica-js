document.addEventListener('DOMContentLoaded', () => {
    
    const pageId = document.body.id; 

    // Logic for the Authentication login and register page
    if (pageId === 'auth-page') {
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const btnShowLogin = document.getElementById('btn-show-login');
        const btnShowRegister = document.getElementById('btn-show-register');
        
        // Elements to show errors in red
        const loginErrorMsg = document.getElementById('login-error');
        const regErrorMsg = document.getElementById('reg-error');

        // Function to clear error messages
        const clearErrors = () => {
            loginErrorMsg.style.display = 'none';
            regErrorMsg.style.display = 'none';
            document.querySelectorAll('input').forEach(i => i.classList.remove('is-invalid'));
        };

        // Event to show the registration form
        btnShowRegister.addEventListener('click', () => {
            clearErrors();
            loginForm.classList.add('d-none');
            registerForm.classList.remove('d-none');
            
            // I change styles of the tab buttons
            btnShowLogin.classList.remove('text-white');
            btnShowLogin.classList.add('text-light-gray');
            btnShowLogin.style.borderBottom = 'none';
            
            btnShowRegister.classList.remove('text-light-gray');
            btnShowRegister.classList.add('text-white');
            btnShowRegister.style.borderBottom = '3px solid #f47521';
        });

        // Event to go back to login
        btnShowLogin.addEventListener('click', () => {
            clearErrors();
            registerForm.classList.add('d-none');
            loginForm.classList.remove('d-none');

            // I change styles back
            btnShowRegister.classList.remove('text-white');
            btnShowRegister.classList.add('text-light-gray');
            btnShowRegister.style.borderBottom = 'none';

            btnShowLogin.classList.remove('text-light-gray');
            btnShowLogin.classList.add('text-white');
            btnShowLogin.style.borderBottom = '3px solid #f47521';
        });

        // Validation and submission of the registration
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;

            // I verify that passwords are the same
            if (password !== confirmPassword) {
                regErrorMsg.style.display = 'block';
                regErrorMsg.innerText = "Passwords do not match.";
                document.getElementById('reg-confirm-password').classList.add('is-invalid');
                return;
            }

            // I verify that the email does not exist already
            const users = getUsers();
            if (users.find(u => u.email === email)) {
                regErrorMsg.style.display = 'block';
                regErrorMsg.innerText = "Email already registered.";
                return;
            }

            // I create the new user with 3 default profiles
            const newUser = {
                email: email,
                password: password,
                profiles: [
                    { name: 'Test', avatar: 'https://w0.peakpx.com/wallpaper/12/612/HD-wallpaper-luffy-smile-smile-anime.jpg', favorites: [] }, 
                    { name: 'Guest', avatar: 'https://static.crunchyroll.com/assets/avatar/170x170/1044-jujutsu-kaisen-satoru-gojo.png', favorites: [] }, 
                    { name: 'Family', avatar: 'https://static.crunchyroll.com/assets/avatar/170x170/dbdiama_avatarbackground2025_avatar_3.png', favorites: [] }  
                ]
            };

            saveUser(newUser);
            alert('Account created! Please Log In.');
            window.location.reload();
        });

        // Login Validation
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const users = getUsers();
            const validUser = users.find(u => u.email === email && u.password === password);

            if (validUser) {
                saveSession(email);
                window.location.href = 'profiles.html';
            } else {
                // I show error in red text
                loginErrorMsg.style.display = 'block';
            }
        });
    }

    // Logic for the Profiles page
    if (pageId === 'profiles-page') {
        const userEmail = getSession();
        // If there is no session I take them out to login
        if (!userEmail) window.location.href = 'auth.html'; 
        else {
            const users = getUsers();
            const currentUser = users.find(u => u.email === userEmail);
            const container = document.getElementById('profiles-container');

            container.innerHTML = '';

            // I draw each user profile
            currentUser.profiles.forEach(profile => {
                const html = `
                    <div class="col-6 col-md-3 text-center profile-item mb-4" onclick="selectProfile('${profile.name}')">
                        <img src="${profile.avatar}" class="profile-avatar rounded-circle mb-3">
                        <h4 class="text-light-gray fw-normal">${profile.name}</h4>
                    </div>
                `;
                container.innerHTML += html;
            });
            
            container.innerHTML += `
                <div class="col-6 col-md-3 text-center profile-item mb-4">
                    <div class="d-flex justify-content-center align-items-center mx-auto rounded-circle mb-3" style="width:150px; height:150px; border:2px solid #333; color:#555;">
                        <span style="font-size: 50px;">+</span>
                    </div>
                    <h4 class="text-light-gray fw-normal">Add Profile</h4>
                </div>
            `;
        }
        
        // I save which profile was chosen
        window.selectProfile = (name) => {
            sessionStorage.setItem('currentProfile', name);
            window.location.href = 'home.html';
        };
    }

    // Logic for the main Home page
    if (pageId === 'home-page') {
        const userEmail = getSession();
        const profileName = sessionStorage.getItem('currentProfile');

        // Security if there is no user or profile it goes out
        if (!userEmail || !profileName) window.location.href = 'index.html';

        const users = getUsers();
        const userIndex = users.findIndex(u => u.email === userEmail);
        const currentUser = users[userIndex];
        const profileIndex = currentUser.profiles.findIndex(p => p.name === profileName);
        const currentProfile = currentUser.profiles[profileIndex];

        // I ensure it has an favorites array
        if (!currentProfile.favorites) currentProfile.favorites = [];

        // Function to add or remove favorites
        window.toggleFavorite = (animeId) => {
            const index = currentProfile.favorites.indexOf(animeId);
            
            if (index === -1) {
                currentProfile.favorites.push(animeId); // Agrego
            } else {
                currentProfile.favorites.splice(index, 1); // Quito
            }

            // I save changes in LocalStorage
            users[userIndex] = currentUser;
            localStorage.setItem('crunchyUsers', JSON.stringify(users));

            renderAllLists();
        };

        // Function to draw an anime card
        const createCard = (anime) => {
            const isFav = currentProfile.favorites.includes(anime.id);
            // I change the icon if it is a favorite
            const iconClass = isFav ? "fas fa-bookmark active" : "far fa-bookmark"; 

            return `
                <div class="col-6 col-md-3 mb-4">
                    <div class="card anime-card bg-transparent border-0 h-100">
                        <div class="position-relative">
                            <img src="${anime.image}" class="img-fluid rounded shadow" alt="${anime.title}">
                        </div>
                        <div class="mt-2 d-flex justify-content-between align-items-start">
                            <div>
                                <h6 class="text-white fw-bold mb-0 text-truncate">${anime.title}</h6>
                                <small class="text-light-gray">${anime.desc}</small>
                            </div>
                            <i class="${iconClass} fs-5 text-white ms-2" onclick="toggleFavorite(${anime.id})"></i>
                        </div>
                    </div>
                </div>
            `;
        };

        const renderList = (items, containerId) => {
            const container = document.getElementById(containerId);
            container.innerHTML = '';
            items.forEach(anime => container.innerHTML += createCard(anime));
        };

        // Function to paint all lists
        const renderAllLists = () => {
            // Favorites list
            const myFavorites = animeCatalog.filter(anime => currentProfile.favorites.includes(anime.id));
            const mySection = document.getElementById('section-mylist');
            
            if (myFavorites.length > 0) {
                mySection.classList.remove('d-none');
                renderList(myFavorites, 'list-mylist');
            } else {
                mySection.classList.add('d-none');
            }

            // Lists by category
            renderList(animeCatalog.filter(a => a.category === 'popular'), 'list-popular');
            renderList(animeCatalog.filter(a => a.category === 'new'), 'list-new');
            renderList(animeCatalog.filter(a => a.category === 'action'), 'list-action');
        };

        renderAllLists();

        document.getElementById('btn-logout').addEventListener('click', logout);
    }
});