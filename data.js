// This array works as my anime catalog
const animeCatalog = [
    // Popular Section
    { 
        id: 1, category: "popular", title: "Demon Slayer", 
        image: "https://m.media-amazon.com/images/M/MV5BZjZjNzI5MDctY2Y4YS00NmM4LTljMmItZTFkOTExNGI3ODRhXkEyXkFqcGdeQXVyNjc3MjQzNTI@._V1_FMjpg_UX1000_.jpg", 
        desc: "Demon hunting action." 
    },
    { 
        id: 2, category: "popular", title: "One Piece", 
        image: "https://a.storyblok.com/f/178900/1448x2048/f6bc0fb45d/one-piece-egghead-arc-part-ii-key-visual.jpg/m/filters:quality(95)format(webp)", 
        desc: "Pirates adventure." 
    },
    { 
        id: 3, category: "popular", title: "Jujutsu Kaisen", 
        image: "https://m.media-amazon.com/images/M/MV5BNGY4MTg3NzgtMmFkZi00NTg5LWExMmEtMWI3YzI1ODdmMWQ1XkEyXkFqcGdeQXVyMjQwMDg0Ng@@._V1_FMjpg_UX1000_.jpg", 
        desc: "Sorcery battle." 
    },
    { 
        id: 4, category: "popular", title: "Attack on Titan", 
        image: "https://a.storyblok.com/f/178900/1770x2500/7d4e311bad/0c4d79592c84e0fd1a88fc7530e5fcac1600729181_main.jpg/m/filters:quality(95)format(webp)", 
        desc: "The last of humanity." 
    },

    // New Releases Section
    { 
        id: 5, category: "new", title: "Spy x Family", 
        image: "https://a.storyblok.com/f/178900/1127x634/66c7afcf56/a5708621d3b23af120d50d9c7965d86b1637343001_main.png/m/filters:quality(95)format(webp)", 
        desc: "Spy family comedy." 
    },
    { 
        id: 6, category: "new", title: "Chainsaw Man", 
        image: "https://a.storyblok.com/f/178900/1064x1596/94d19bd337/c6827c0c18d3d99fe635177fb28f618f1663585498_main.png/m/filters:quality(95)format(webp)", 
        desc: "Devils and chainsaws." 
    },
    { 
        id: 7, category: "new", title: "Blue Lock", 
        image: "https://a.storyblok.com/f/178900/1064x1504/c7214069da/blue-lock-season-2-key-visual.png/m/filters:quality(95)format(webp)", 
        desc: "Soccer survival." 
    },
    { 
        id: 8, category: "new", title: "Vinland Saga", 
        image: "https://a.storyblok.com/f/178900/640x905/c1db15c65e/e5a0f72662971556ec91af8954432b4b1556103165_full.jpg/m/640x905", 
        desc: "Viking epic." 
    },

    // Action Section
    { 
        id: 9, category: "action", title: "Naruto Shippuden", 
        image: "https://m.media-amazon.com/images/M/MV5BZmQ5NGFiNWEtMmMyMC00MDdiLTg4YjktOGY5Yzc2MDUxMTE1XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg", 
        desc: "Ninja war." 
    },
    { 
        id: 10, category: "action", title: "Bleach", 
        image: "https://a.storyblok.com/f/178900/960x1357/196d93432c/bleach-color-kv1.jpeg/m/filters:quality(95)format(webp)", 
        desc: "Soul Reapers." 
    },
    { 
        id: 11, category: "action", title: "Dragon Ball Z", 
        image: "https://a.storyblok.com/f/178900/640x960/7051c708dc/ab001b1cb053ec0d7b1b47b0f7bf98e71647329181_full.jpg/m/filters:quality(95)format(webp)", 
        desc: "Super Saiyan." 
    },
    { 
        id: 12, category: "action", title: "Hunter x Hunter", 
        image: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=cover,format=auto,quality=85,width=1920/keyart/GY3VKX1MR-backdrop_wide", 
        desc: "Become a Hunter." 
    }
];

// Helper functions to manage LocalStorage

// Get the saved list of users
function getUsers() {
    const users = localStorage.getItem('crunchyUsers');
    return users ? JSON.parse(users) : [];
}

// Save a new user to the list
function saveUser(userObject) {
    const users = getUsers();
    users.push(userObject);
    localStorage.setItem('crunchyUsers', JSON.stringify(users));
}

// Save the current user's email in SessionStorage
function saveSession(email) {
    sessionStorage.setItem('currentUserEmail', email);
}

// Get who is logged in
function getSession() {
    return sessionStorage.getItem('currentUserEmail');
}

// Log out by clearing temporary storage
function logout() {
    sessionStorage.clear();
    window.location.href = 'index.html';
}