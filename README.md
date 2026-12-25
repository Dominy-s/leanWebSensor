# leanWebSensor: controle web de máquina industrial (IoT)

Sistema IoT que permite **ligar, desligar e reiniciar uma máquina de uma planta lean pela internet** e **acompanhar a contagem de produção em tempo real**, pelo computador ou pelo celular.

Projeto desenvolvido na **Especialização Técnica em Internet das Coisas do SENAI Uberaba (2024)**, a partir do código-base da turma.

![Diagrama da arquitetura](diagramas/diagrama.jpg)

## Como funciona

```
Página web  ──POST /chaves──▶  Servidor Node.js  ◀──GET /chaves──  Raspberry Pi (Python)  ──GPIO──▶  CLP / máquina
(HTML/CSS/JS) ◀─GET /producao──  (Express, Render) ◀─POST /producao──  lê o sensor e conta peças
```

1. Na **página web**, o operador clica em *Ligar*, *Desligar* ou *Restart*. A página envia o comando em JSON para o servidor.
2. O **servidor** (Node.js + Express, hospedado no Render) guarda o último comando e os dados de produção.
3. O **script Python no Raspberry Pi** busca o comando, aciona as saídas (GPIO) ligadas ao CLP da planta e conta as peças pelo sensor (detecção de borda de descida).
4. A contagem e o estado da máquina voltam ao servidor e aparecem na página, que se atualiza a cada 2 segundos.

## Funcionalidades

- Comandos remotos de ligar, desligar e reiniciar a máquina.
- Contador de produção em tempo real.
- Exibição do estado da máquina (LIGADO / DESLIGADO).
- **Alerta de "ERRO DE ACIONAMENTO"**: se a máquina está ligada e a contagem não muda por 10 segundos, a página avisa o operador.

## Tecnologias

| Parte | Tecnologias |
|---|---|
| Página web | HTML, CSS, JavaScript (Fetch API) |
| Servidor | Node.js, Express, API REST com JSON, Render |
| Dispositivo IoT | Python, Raspberry Pi, RPi.GPIO, requests |
| Hardware | Sensor de presença, CLP, esquema elétrico em `circuitoIOT/` |

## Estrutura

```
paginaWeb/    página de controle (index.html, styles.css, script.js)
server/       API em Node.js/Express (rotas /chaves e /producao)
cliente/      script Python que roda no Raspberry Pi
circuitoIOT/  esquema elétrico do circuito
diagramas/    diagrama da arquitetura (draw.io)
```

## Como executar

**Servidor**
```bash
cd server
npm install express body-parser cors
node server.js        # usa a porta da variável PORT ou 3000
```

**Raspberry Pi**
```bash
pip install RPi.GPIO requests
python3 cliente/cliente.py
```

**Página web**: abra `paginaWeb/index.html` no navegador. Se o servidor estiver em outro endereço, ajuste as URLs no início do `script.js` e do `cliente.py`.

## Minha contribuição

- Publicação do meu próprio servidor na nuvem (Render) e ligação da página e do Raspberry Pi a ele.
- Exibição do estado da máquina na página.
- Lógica de detecção de falha de acionamento.

## Autor

**Dominy Donizetti Silva**, estudante de Análise e Desenvolvimento de Sistemas (IFTM)
[LinkedIn](https://www.linkedin.com/in/dominy-donizetti-b456b9249/)
