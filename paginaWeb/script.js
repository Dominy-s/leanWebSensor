// Elementos da página
const ligarButton = document.getElementById('ligarButton');
const desligarButton = document.getElementById('desligarButton');
const restartButton = document.getElementById('restartButton');
const producaoDisplay = document.getElementById('producaoDisplay');
const statusDisplay = document.getElementById('status');
const erroDisplay = document.getElementById('erro');

// URLs do servidor na nuvem (Render)
const urlPost = 'https://leanwebsensor-lbd8.onrender.com/chaves';
const urlGet = 'https://leanwebsensor-lbd8.onrender.com/producao';

// Detecção de falha: se a máquina está LIGADA e a contagem não muda
// por LIMITE_ERRO leituras seguidas (2 s cada), mostra um alerta.
const LIMITE_ERRO = 5;
let contaErro = 0;
let sensorAnterior = null;

function receiverRequest() {
    fetch(urlGet, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(json => {
        producaoDisplay.textContent = `Produção: ${json.sensor}`;
        statusDisplay.textContent = json.msg ?? '';

        if (json.msg === 'LIGADO') {
            if (json.sensor === sensorAnterior) {
                contaErro = contaErro + 1;
            } else {
                contaErro = 0;
                sensorAnterior = json.sensor;
            }
            erroDisplay.textContent = contaErro >= LIMITE_ERRO ? 'ERRO DE ACIONAMENTO' : '';
        } else {
            contaErro = 0;
            sensorAnterior = json.sensor;
            erroDisplay.textContent = '';
        }
    })
    .catch(error => {
        statusDisplay.textContent = 'Sem conexão com o servidor';
        console.error('Erro ao buscar a produção:', error);
    });
}

setInterval(receiverRequest, 2000);
receiverRequest();

ligarButton.addEventListener('click', () => {
    sendRequest({ "liga": 1, "desliga": 0, "restart": 0 });
});

desligarButton.addEventListener('click', () => {
    sendRequest({ "liga": 0, "desliga": 1, "restart": 0 });
});

restartButton.addEventListener('click', () => {
    sendRequest({ "liga": 0, "desliga": 0, "restart": 1 });
});

function sendRequest(data) {
    fetch(urlPost, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .catch(error => console.error('Erro ao enviar o comando:', error));
}
