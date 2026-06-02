const voos_partidas = [
    { hora: "14:30", destino: "Díli (DIL)", voo: "AZ501", companhia: "Alitalia", portao: "A1", estado: "Check-in aberto" },
    { hora: "15:15", destino: "Honolulu (HNL)", voo: "TP502", companhia: "TAP Air Portugal", portao: "A2", estado: "Embarque imediato" },
    { hora: "16:00", destino: "Jacarta (CGK)", voo: "LH503", companhia: "Lufthansa", portao: "A3", estado: "Voo em Atraso" },
    { hora: "16:45", destino: "Reykjavík (KEF)", voo: "AF504", companhia: "Air France", portao: "A4", estado: "Última chamada" },
    { hora: "17:10", destino: "Berlim (BER)", voo: "BA605", companhia: "British Airways", portao: "B1", estado: "Embarque imediato" },
    { hora: "17:45", destino: "Tokyo (HND)", voo: "KL606", companhia: "KLM Royal Dutch", portao: "B2", estado: "Check-in aberto" },
    { hora: "18:20", destino: "Pequim (PEK)", voo: "SR607", companhia: "SWISS", portao: "B3", estado: "Última chamada" },
    { hora: "18:55", destino: "São Tomé (TPS)", voo: "IB608", companhia: "Iberia", portao: "B4", estado: "Embarque imediato" },
    { hora: "19:30", destino: "Berna (ZRH)", voo: "VY609", companhia: "Vueling", portao: "B5", estado: "Check-in aberto" },
    { hora: "20:00", destino: "Manila (MNL)", voo: "OS610", companhia: "Austrian Airlines", portao: "B6", estado: "Última chamada" },
    { hora: "20:45", destino: "Sarajevo (SJJ)", voo: "SK611", companhia: "SAS Scandinavian", portao: "B7", estado: "Embarque imediato" },
    { hora: "21:15", destino: "Oslo (OSL)", voo: "DY712", companhia: "Norwegian", portao: "C1", estado: "Voo em Atraso" },
    { hora: "21:50", destino: "Seul (ICN)", voo: "TP713", companhia: "TAP Air Portugal", portao: "C2", estado: "Última chamada" },
    { hora: "22:10", destino: "Brasília (BSB)", voo: "LH714", companhia: "Lufthansa", portao: "C3", estado: "Embarque imediato" },
    { hora: "22:40", destino: "Madrid (MAD)", voo: "AF715", companhia: "Air France", portao: "C4", estado: "Check-in aberto" }
];

const voos_chegadas = [
    { hora: "13:15", origem: "Díli (DIL)", voo: "AZ501", companhia: "Alitalia", portao: "A1", estado: "Chegou" },
    { hora: "13:50", origem: "Honolulu (HNL)", voo: "TP502", companhia: "TAP Air Portugal", portao: "A2", estado: "Previsto" },
    { hora: "14:20", origem: "Jacarta (CGK)", voo: "LH503", companhia: "Lufthansa", portao: "A3", estado: "Cancelado" },
    { hora: "14:55", origem: "Reykjavík (KEF)", voo: "AF504", companhia: "Air France", portao: "A4", estado: "Chegou" },
    { hora: "15:30", origem: "Berlim (BER)", voo: "BA605", companhia: "British Airways", portao: "B1", estado: "Previsto" },
    { hora: "16:10", origem: "Tokyo (HND)", voo: "KL606", companhia: "KLM Royal Dutch", portao: "B2", estado: "Chegou" },
    { hora: "16:45", origem: "Pequim (PEK)", voo: "SR607", companhia: "SWISS", portao: "B3", estado: "Cancelado" },
    { hora: "17:20", origem: "São Tomé (TPS)", voo: "IB608", companhia: "Iberia", portao: "B4", estado: "Previsto" },
    { hora: "17:55", origem: "Berna (ZRH)", voo: "VY609", companhia: "Vueling", portao: "B5", estado: "Chegou" },
    { hora: "18:30", origem: "Manila (MNL)", voo: "OS610", companhia: "Austrian Airlines", portao: "B6", estado: "Cancelado" },
    { hora: "19:05", origem: "Sarajevo (SJJ)", voo: "SK611", companhia: "SAS Scandinavian", portao: "B7", estado: "Previsto" },
    { hora: "19:40", origem: "Oslo (OSL)", voo: "DY712", companhia: "Norwegian", portao: "C1", estado: "Chegou" },
    { hora: "20:15", origem: "Seul (ICN)", voo: "TP713", companhia: "TAP Air Portugal", portao: "C2", estado: "Cancelado" },
    { hora: "20:50", origem: "Brasília (BSB)", voo: "LH714", companhia: "Lufthansa", portao: "C3", estado: "Previsto" },
    { hora: "21:25", origem: "Madrid (MAD)", voo: "AF715", companhia: "Air France", portao: "C4", estado: "Chegou" }
];

let indiceAtual = 0;
const VOOS_POR_TELA = 5;
let painelAtivo = "partidas";

function obterClasseEstado(estado) {
    const estadoMapa = {
        "Check-in aberto": "estado-checkin-aberto",
        "Embarque imediato": "estado-embarque-imediato",
        "Voo em Atraso": "estado-atraso",
        "Última chamada": "estado-ultima-chamada",
        "Cancelado": "estado-cancelado",
        "Chegou": "estado-chegou",
        "Previsto": "estado-previsto"
    };
    return estadoMapa[estado] || "estado-horario";
}

function converterHoraParaMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

function atualizarEstadosReais() {
    const agora = new Date();
    const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
    
    // Atualizar partidas
    voos_partidas.forEach((voo) => {
        const minutosSaida = converterHoraParaMinutos(voo.hora);
        const diferenca = minutosSaida - minutosAgora;
        
        if (!voo.atrasoDefinido && Math.random() < 0.1 && diferenca > 5) {
            voo.atrasoDefinido = true;
            voo.atrasoMinutos = Math.floor(Math.random() * 30) + 5;
        }
        
        const diferencaAjustada = diferenca - (voo.atrasoMinutos || 0);
        
        if (diferencaAjustada < -15) {
            voo.estado = "Partiu";
        } else if (diferencaAjustada < 0) {
            voo.estado = "Cancelado";
        } else if (diferencaAjustada <= 5) {
            voo.estado = "Última chamada";
        }else if (diferencaAjustada <= 15) {
            voo.estado = "Embarque imediato";
        } else if (diferencaAjustada <= 30) {
            voo.estado = "Confirmado";
        }else if (voo.atrasoMinutos) {
            voo.estado = "Voo em Atraso";
        } else {
            voo.estado = "Check-in aberto";
        }
    });
    
    // Atualizar chegadas
    voos_chegadas.forEach((voo) => {
        const minutosChegada = converterHoraParaMinutos(voo.hora);
        const diferenca = minutosChegada - minutosAgora;
        
        if (!voo.atrasoDefinido && Math.random() < 0.1 && diferenca > 5) {
            voo.atrasoDefinido = true;
            voo.atrasoMinutos = Math.floor(Math.random() * 30) + 5;
        }
        
        const diferencaAjustada = diferenca - (voo.atrasoMinutos || 0);
        
        if (diferencaAjustada < -15) {
            voo.estado = "Chegou";
        } else if (diferencaAjustada < 0) {
            voo.estado = "Cancelado";
        } else if (diferencaAjustada <= 15) {
            voo.estado = "Previsto";
        } else if (voo.atrasoMinutos) {
            voo.estado = "Voo em Atraso";
        } else {
            voo.estado = "Previsto";
        }
    });
    
    carregarPainel();
}

function carregarPainel() {
    if (painelAtivo === "partidas") {
        const corpoTabela = document.querySelector("#tabela-partidas tbody");
        const voosExibidos = voos_partidas.slice(indiceAtual, indiceAtual + VOOS_POR_TELA);
        
        const linhas = voosExibidos.map((voo) => `
            <tr>
                <td>${voo.hora}</td>
                <td>${voo.destino}</td>
                <td>${voo.voo}</td>
                <td>${voo.companhia}</td>
                <td>${voo.portao}</td>
                <td class="${obterClasseEstado(voo.estado)}">${voo.estado}</td>
            </tr>
        `).join("");
        
        corpoTabela.innerHTML = linhas;
    } else {
        const corpoTabela = document.querySelector("#tabela-chegadas tbody");
        const voosExibidos = voos_chegadas.slice(indiceAtual, indiceAtual + VOOS_POR_TELA);
        
        const linhas = voosExibidos.map((voo) => `
            <tr>
                <td>${voo.hora}</td>
                <td>${voo.origem}</td>
                <td>${voo.voo}</td>
                <td>${voo.companhia}</td>
                <td>${voo.portao}</td>
                <td class="${obterClasseEstado(voo.estado)}">${voo.estado}</td>
            </tr>
        `).join("");
        
        corpoTabela.innerHTML = linhas;
    }
}

function rotacionarVoos() {
    const voos = painelAtivo === "partidas" ? voos_partidas : voos_chegadas;
    indiceAtual = (indiceAtual + VOOS_POR_TELA) % voos.length;
}

function mudarPainel(painel) {
    painelAtivo = painel;
    indiceAtual = 0;
    
    const secaoPartidas = document.getElementById("secao-partidas");
    const secaoChegadas = document.getElementById("secao-chegadas");
    const btnPartidas = document.getElementById("btn-partidas");
    const btnChegadas = document.getElementById("btn-chegadas");
    
    if (painel === "partidas") {
        secaoPartidas.classList.add("ativo");
        secaoChegadas.classList.remove("ativo");
        btnPartidas.classList.add("ativo");
        btnChegadas.classList.remove("ativo");
    } else {
        secaoPartidas.classList.remove("ativo");
        secaoChegadas.classList.add("ativo");
        btnPartidas.classList.remove("ativo");
        btnChegadas.classList.add("ativo");
    }
    
    carregarPainel();
}

window.onload = () => {
    document.getElementById("btn-partidas").addEventListener("click", () => mudarPainel("partidas"));
    document.getElementById("btn-chegadas").addEventListener("click", () => mudarPainel("chegadas"));
    
    atualizarEstadosReais();
    setInterval(atualizarEstadosReais, 5000);
    setInterval(rotacionarVoos, 10000);
};
