import { API_GITHUB, API_CANDIDATS } from "./config.js";

async function request(url, methode = "GET", donnees = null){
    const options = { method: methode };
    if (donnees){
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(donnees);
    }
    const response = await fetch(url, options);
    if (!response.ok){
        const error = new Error("Erreur " + response.status);
        error.status = response.status;
        throw error;
    }
    return await response.json();
}

export async function getUser(user){
    return await request(`${API_GITHUB}/users/${user}`);
}

export async function getRepos(user){
    return await request(`${API_GITHUB}/users/${user}/repos?per_page=100&sort=updated`);
}

export async function getProfile(user){
    const [donneesUser, repos] = await Promise.all([getUser(user), getRepos(user)]);
    const donneesRepo = repos.map(repo => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        updated_at: repo.updated_at
    }));
    return { donneesUser, donneesRepo };
}

// MockAPI

export async function getCandidats(){
    return await request(API_CANDIDATS);
}

export async function ajouterCandidat(candidat){
    return await request(API_CANDIDATS, "POST", candidat);
}

export async function modifierCandidat(id, donnees){
    return await request(`${API_CANDIDATS}/${id}`, "PUT", donnees);
}

export async function supprimerCandidat(id){
    return await request(`${API_CANDIDATS}/${id}`, "DELETE");
}