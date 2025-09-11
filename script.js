document.addEventListener('DOMContentLoaded', () => {
    const cepInput = document.getElementById('cep-input');
    const btn = document.getElementById('cep-btn');
    const enderecoResultado = document.getElementById('endereco-resultado');

    const buscarCep = async () => {
        const cep = cepInput.value;

        if (cep.length !== 8 || !/^[0-9]{8}$/.test(cep)) {
            enderecoResultado.innerHTML = `<p style="color: red;">CEP inválido. Digite 8 números.</p>`;
            return;
        }

        enderecoResultado.innerHTML = `<p>Buscando...</p>`;

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

            if (!response.ok) {
                throw new Error('Não foi possível conectar à API');
            }

            const data = await response.json();

            if (data.erro) {
                enderecoResultado.innerHTML = `<p style="color: orange;">CEP não encontrado.</p>`;
            } else {
                enderecoResultado.innerHTML = `
                    <p><strong>Logradouro:</strong> ${data.logradouro}</p>
                    <p><strong>Bairro:</strong> ${data.bairro}</p>
                    <p><strong>Cidade:</strong> ${data.localidade}</p>
                    <p><strong>Estado:</strong> ${data.uf}</p>
                    <p><strong>IBGE:</strong> ${data.ibge}</p>
                `;
            }
        } catch (error) {
            enderecoResultado.innerHTML = `<p style="color: red;">Erro ao buscar CEP: ${error.message}</p>`;
        }
    };

    btn.addEventListener('click', buscarCep);

    const paisInput = document.getElementById('pais-input');
    const paisBtn = document.getElementById('pais-btn');
    const paisResultado = document.getElementById('pais-resultado');

    const buscarPais = async () => {
        const pais = paisInput.value.trim();

        if (!pais) {
            paisResultado.innerHTML = `<p style="color: red;">Digite o nome de um país.</p>`;
            return;
        }

        paisResultado.innerHTML = `<p>Buscando...</p>`;

        try {
            const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(pais)}?fullText=true`);

            if (!response.ok) {
                throw new Error('Não foi possível conectar à API');
            }

            const data = await response.json();

            if (!data || data.status === 404) {
                paisResultado.innerHTML = `<p style="color: orange;">País não encontrado.</p>`;
            } else {
                const info = data[0];
                paisResultado.innerHTML = `
                    <p><strong>Nome:</strong> ${info.translations?.por?.common || info.name.common}</p>
                    <p><strong>Capital:</strong> ${info.capital ? info.capital[0] : 'N/A'}</p>
                    <p><strong>Região:</strong> ${info.region}</p>
                    <p><strong>População:</strong> ${info.population.toLocaleString('pt-BR')}</p>
                    <p><strong>Bandeira:</strong> <img src="${info.flags.svg}" alt="Bandeira de ${info.name.common}" style="width:40px;vertical-align:middle;"></p>
                `;
            }
        } catch (error) {
            paisResultado.innerHTML = `<p style="color: red;">Erro ao buscar país: ${error.message}</p>`;
        }
    };

    paisBtn.addEventListener('click', buscarPais);
}); 