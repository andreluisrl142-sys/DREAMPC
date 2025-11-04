// script.js — DreamPC v4 + Simulação de FPS
document.addEventListener("DOMContentLoaded", () => {
  // ========================== ELEMENTOS ==========================
  const selectorsContainer = document.getElementById("selectors");
  const compatibility = document.getElementById("compatibility-message");
  const power = document.getElementById("power-message");
  const totalPrice = document.getElementById("total-price");
  const list = document.getElementById("selected-parts-list");
  const chatInput = document.getElementById("chat-input");
  const chatResponse = document.getElementById("chat-response");
  const fpsOutput = document.getElementById("fps-output"); // NOVO ELEMENTO PARA FPS

  // ========================== PEÇAS ==========================
  const components = {
    gpu: [
      { name: "RTX 3070", price: 3000, power: 220, socket: "PCIe", score: 100 },
      { name: "RTX 3060", price: 2000, power: 170, socket: "PCIe", score: 85 },
      { name: "RX 6600", price: 1500, power: 132, socket: "PCIe", score: 70 },
      { name: "GTX 1660", price: 1300, power: 120, socket: "PCIe", score: 55 },
    ],
    cpu: [
      { name: "Ryzen 5 5600X", price: 1200, socket: "AM4", power: 65, score: 80 },
      { name: "Ryzen 7 5800X", price: 1600, socket: "AM4", power: 105, score: 95 },
      { name: "i5-10400F", price: 1000, socket: "LGA1200", power: 65, score: 60 },
      { name: "i7-10700K", price: 1800, socket: "LGA1200", power: 125, score: 100 },
    ],
    motherboard: [
      { name: "ASUS B450M", price: 800, socket: "AM4" },
      { name: "MSI B550", price: 900, socket: "AM4" },
      { name: "Gigabyte Z490", price: 1000, socket: "LGA1200" },
      { name: "ASRock Z590", price: 1100, socket: "LGA1200" },
    ],
    ram: [
      { name: "Corsair 16GB DDR4", price: 400 },
      { name: "G.Skill 16GB DDR4", price: 380 },
    ],
    psu: [
      { name: "EVGA 500W", price: 300, watt: 500 },
      { name: "Corsair 550", price: 110, watt: 550},
      { name: "Corsair 600", price: 496, watt: 600},
      { name: "Corsair 650W", price: 400, watt: 650 },
      { name: "Readragon 700", price: 387, watt: 700},
      { name: "Thermaltake 750W", price: 500, watt: 750},
      { name: "Corsair 800", price: 509, watt: 800},
      { name: "corsair 850", price: 460, watt: 850}, 
      { name: "corsair 900", price: 723, watt: 900}, 
      { name: "corsair 1000", price: 869, watt: 1000},
      { name: "Readragon 1200", price: 1119, watt: 1200},
    ],
    game: [ // NOVO SELECT PARA JOGOS
      { name: "Cyberpunk 2077", weight: 1.0 },
      { name: "Valorant", weight: 0.5 },
      { name: "Minecraft", weight: 0.6 },
      { name: "Fortnite", weight: 0.7 },
    ]
  };

  // ========================== CRIAR SELECTS ==========================
  for (let type in components) {
    const label = document.createElement("label");
    label.classList.add("form-label", "mt-2");
    label.textContent = type.toUpperCase();

    const select = document.createElement("select");
    select.classList.add("form-select");
    select.id = `${type}-select`;

    select.innerHTML =
      `<option value="">-- Selecione ${type} --</option>` +
      components[type]
        .map(c => `
          <option 
            value="${c.name}" 
            data-price="${c.price || 0}" 
            data-power="${c.power || 0}" 
            data-socket="${c.socket || ""}" 
            data-watt="${c.watt || 0}" 
            data-score="${c.score || 0}"
            data-weight="${c.weight || 1}">
            ${c.name}${c.price ? ` - R$${c.price}` : ""}
          </option>`)
        .join("");

    selectorsContainer.append(label, select);
  }

// ========================== CHATBOT ==========================
const chatRules = [
  { keywords: ["oi", "olá", "hello"], response: "Olá! 👋 Sou o assistente técnico da DreamPC. Pergunte-me sobre CPU, GPU, RAM, fonte ou FPS." },
  { keywords: ["cpu"], response: "A CPU é o núcleo de estabilidade. Combine com uma GPU equilibrada para melhor desempenho." },
  { keywords: ["gpu"], response: "A GPU amplifica o campo visual. Equilíbrio entre CPU e GPU evita flutuações no desempenho." },
  { keywords: ["temperatura", "aquecimento"], response: "O aquecimento indica desequilíbrio térmico. Melhore dissipação e fluxo de ar." },
  { keywords: ["fonte"], response: "A fonte é o estabilizador do campo energético. Certifique-se que suprirá ao menos 30% acima do consumo total." },
  { keywords: ["ram"], response: "A memória RAM distribui energia computacional. Pouca RAM gera instabilidade perceptível." },
  { keywords: ["incompatibilidade", "incompat"], response: "Uma incompatibilidade indica desalinhamento entre sockets ou potência da fonte." },
  { keywords: ["fps"], response: "O FPS depende da harmonia entre CPU e GPU. Deseja simular o desempenho agora?" },
  { keywords: ["amd"], response: "Para builds AMD, combine Ryzen com placas-mãe compatíveis AM4 e GPUs Radeon para melhor custo-benefício." },
  { keywords: ["nvidia"], response: "Para builds NVIDIA, combine Intel ou AMD com GPUs GeForce e placa-mãe compatível." },
];

function getChatResponse(msg) {
  msg = msg.toLowerCase();
  for (let rule of chatRules) {
    if (rule.keywords.some(k => msg.includes(k))) return rule.response;
  }
  return "Posso avaliar equilíbrio do setup, consumo energético ou sugerir ajustes. Pergunte sobre CPU, GPU, RAM, fonte ou FPS.";
}

function handleChat() {
  const userMsg = chatInput.value.trim();
  if (!userMsg) return;

  const reply = getChatResponse(userMsg);
  chatResponse.innerHTML += `
    <div><strong class="text-primary">Você:</strong> ${userMsg}</div>
    <div><strong class="text-success">Assistente:</strong> ${reply}</div>
    <hr class="my-2">
  `;
  chatInput.value = "";
  chatResponse.scrollTop = chatResponse.scrollHeight;
}

// Evento do botão “Enviar”
document.getElementById("chat-send").addEventListener("click", handleChat);

// Evento Enter no input
chatInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault(); // previne envio padrão ou submit do form
    handleChat();       // envia mensagem
  }
});

  // ========================== BOTÕES ==========================
  document.getElementById("checkBtn").addEventListener("click", checkSetup);
  document.getElementById("amazonBtn").addEventListener("click", buyOnAmazon);
  document.getElementById("guideBtn").addEventListener("click", showGuide);

  function buyOnAmazon() {
    const item = prompt("Digite o nome da peça que deseja procurar na Amazon:");
    if (!item) return;
    const url = `https://www.amazon.com.br/s?k=${encodeURIComponent(item)}`;
    window.open(url, "_blank");
  }

  function showGuide() {
    const modal = new bootstrap.Modal(document.getElementById("pcGuideModal"));
    modal.show();
  }

  // ========================== FUNÇÃO CHECK SETUP ==========================
  function checkSetup() {
    let total = 0;
    let cpu = document.getElementById("cpu-select");
    let mb = document.getElementById("motherboard-select");
    let gpu = document.getElementById("gpu-select");
    let psu = document.getElementById("psu-select");
    let game = document.getElementById("game-select");

    let cpuPower = Number(cpu.selectedOptions[0]?.dataset.power || 0);
    let gpuPower = Number(gpu.selectedOptions[0]?.dataset.power || 0);
    let psuPower = Number(psu.selectedOptions[0]?.dataset.watt || 0);
    let socketCPU = cpu.selectedOptions[0]?.dataset.socket;
    let socketMB = mb.selectedOptions[0]?.dataset.socket;

    document.querySelectorAll("select").forEach(sel => {
      if (sel.value) total += Number(sel.selectedOptions[0].dataset.price || 0);
    });

    totalPrice.textContent = total.toLocaleString("pt-BR");

    if (socketCPU && socketMB && socketCPU !== socketMB) {
      compatibility.textContent = "❌ CPU e Placa-mãe incompatíveis — desalinhamento energético detectado.";
    } else {
      compatibility.textContent = "✅ Compatibilidade confirmada — fluxos de energia em equilíbrio.";
    }

    if (psuPower < cpuPower + gpuPower + 100) {
      power.textContent = "⚠️ Fonte insuficiente — possível instabilidade.";
    } else {
      power.textContent = "✅ Fonte adequada — campo estável e coerente.";
    }

    const selected = Array.from(document.querySelectorAll("select"))
      .filter(s => s.value)
      .map(s => `<li class="list-group-item bg-dark text-light">${s.value}</li>`)
      .join("");
    list.innerHTML = selected;

    updateCharts(cpuPower, gpuPower, psuPower);
    updateFPS(cpuPower, gpuPower, game?.selectedOptions[0]?.dataset.weight || 1); // NOVO
  }

  // ========================== SIMULAÇÃO DE FPS ==========================
  function updateFPS(cpuScore, gpuScore, gameWeight) {
    // Fórmula simples aproximada
    const fps = Math.round((cpuScore + gpuScore) * 1.5 / gameWeight);
    fpsOutput.textContent = `🎮 Estimativa de FPS: ${fps}`;
  }

  // ========================== GRÁFICOS ==========================
  let stabilityChart, performanceChart;

  function updateCharts(cpuPower, gpuPower, psuPower) {
    const ctx1 = document.getElementById("stabilityChart");
    const ctx2 = document.getElementById("performanceChart");

    if (stabilityChart) stabilityChart.destroy();
    if (performanceChart) performanceChart.destroy();

    const stability = Math.min(100, Math.round((psuPower / (cpuPower + gpuPower + 100)) * 100));
    const balance = Math.min(100, Math.round((Math.min(cpuPower, gpuPower) / Math.max(cpuPower, gpuPower || 1)) * 100));

    stabilityChart = new Chart(ctx1, {
      type: "bar",
      data: {
        labels: ["Equilíbrio CPU/GPU", "Fonte", "Sistema"],
        datasets: [{ label: "Estabilidade (%)", data: [balance, stability, (stability + balance)/2], backgroundColor: ["#4caf50", "#2196f3", "#9c27b0"] } ],
      },
      options: { scales: { y: { beginAtZero: true, max: 100 } } },
    });

    performanceChart = new Chart(ctx2, {
      type: "bar",
      data: {
        labels: ["CPU", "GPU"],
        datasets: [{ label: "Fluxo Energético (W)", data: [cpuPower, gpuPower], backgroundColor: ["#ff9800", "#00bcd4"] } ],
      },
      options: { scales: { y: { beginAtZero: true } } },
    });
  }
});
