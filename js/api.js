const API_BASE_URL =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
        ? "http://localhost:8080"
        : "https://preco-teto-api-v1.onrender.com";

const api = {
    // Cadastrar
    async save(dados){
        const resposta =await fetch(`${API_BASE_URL}/v1/save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });
        if (!resposta.ok) { throw new Error(`Erro ao salvar os dados ${resposta.status}`); }
        return resposta.status;
    },

    // Listar
    async listar(){
        const resposta =await fetch(`${API_BASE_URL}/v1/list`);
        if (!resposta.ok) { throw new Error(`Erro ao listar os dados ${resposta.status}`); }
        return resposta.json();
    },

    async update(id, dados){
        const resposta = await fetch(`${API_BASE_URL}/v1/save/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });
        if (!resposta.ok) { throw new Error(`Erro ao atualizar os dados ${resposta.status}`); }
        return resposta.status;
    },

    async delete(id){
        try{
            const response = await fetch(`${API_BASE_URL}/v1/list/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) { throw new Error(`Erro ao excluir os dados ${response.status}`); }
            return response.status;
        }
        catch (error){
            throw new Error(`Erro ao excluir os dados ${error.message}`);
        }
    }

}

window.api = api;