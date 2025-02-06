
export async function fetchJSON(uri:URL,jsonf:Function) {
    const response = await fetch(uri);
    const json = await response.json();
    jsonf(json);
}

export async function returnJSON(uri:URL) {
    const response = await fetch(uri);
    return await response.json();
}

// https://stackoverflow.com/questions/7346563/loading-local-json-file
// fetch("https://query-gra.koyeb.app/bd/neon/jsonPG/v_persons/%20and%20status%20%3C%3E%20'client'")
//     .then(response => response.json())
//     .then(json => console.log(json))

