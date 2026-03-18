// Use rawg para la API

const API_KEY = '3a9b7656546f4c82935b5ea227a53409'; 
const API_URL = `https://api.rawg.io/api/games?key=${API_KEY}&page_size=12&ordering=-rating`;

const container = document.getElementById('data-container');
const fetchBtn = document.getElementById('fetch-btn');
const axiosBtn = document.getElementById('axios-btn');

//FUNCION PARA PINTAR LOS JUEGOS
const renderGames = (games) => {
    container.innerHTML = ''; 
    
    games.forEach(game => {
        const card = document.createElement('div');
        card.classList.add('game-card');
        
        card.innerHTML = `
            <img src="${game.background_image || 'https://via.placeholder.com/400x200'}" alt="${game.name}">
            <div class="info">
                <h3>${game.name}</h3>
                <span class="rating">⭐ ${game.rating} / 5</span>
                <p style="font-size: 0.8rem; color: #aaa; margin-top: 10px;">
                    Plataformas: ${game.platforms.map(p => p.platform.name).slice(0, 3).join(', ')}
                </p>
            </div>
        `;
        container.appendChild(card);
    });
};

//METODO FETCH
const loadWithFetch = async () => {
    console.log("🚀 Iniciando Fetch...");
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Fallo en red: ${response.status}`);
        
        const data = await response.json();
        renderGames(data.results);
        console.log("✅ Datos obtenidos con Fetch");
    } catch (err) {
        console.error("❌ Error en Fetch:", err);
        alert("Hubo un error al conectar con la API (revisa tu API Key).");
    }
};

//METODO AXIOS
const loadWithAxios = async () => {
    console.log("🚀 Iniciando Axios...");
    try {
        const response = await axios.get(API_URL);
        // Axios ya parseó el JSON, está directo en .data
        renderGames(response.data.results);
        console.log("✅ Datos obtenidos con Axios");
    } catch (err) {
        console.error("❌ Error en Axios:", err);
        alert("Fallo en la petición con Axios.");
    }
};

fetchBtn.addEventListener('click', loadWithFetch);
axiosBtn.addEventListener('click', loadWithAxios);