//Const that contains HTTP requests for our API
export const api = {
    base: 'http://localhost:5000',
    get: async param => {
        debugger
        const response = await fetch(`${api.base}${param}`);
        if (!response.ok) throw new Error(`Error: ${response.statusText}`);
        return await response.json();
    },
    post: async (param, data) => {
        const response = await fetch(`${api.base}${param}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`Error: ${response.statusText}`);
        return await response.json();
    }
};
