const quadradoform = document.getElementById("QuadradoForm");
const trianguloform = document.getElementById("TrianguloForm");
const circuloform = document.getElementById("CirculoForm");
const trapezioform = document.getElementById("TrapezioForm");

const TrianguloBtn = document.getElementById("TrianguloBtn");
const QuadradoBtn = document.getElementById("QuadradoBtn");
const CirculoBtn = document.getElementById("CirculoBtn");
const TrapezioBtn = document.getElementById("TrapezioBtn");

const Resultadodiv = document.getElementById("resultado");

function escondidinho(){
    [quadradoform, trianguloform, circuloform, trapezioform].forEach(form => form.style.display = "none");
}

TrianguloBtn.addEventListener ("click", () => { escondidinho(); trianguloform.style.display = "block"; Resultadodiv.style.display = "";});
QuadradoBtn.addEventListener ("click", () => { escondidinho(); quadradoform.style.display = "block"; Resultadodiv.style.display = "";});
CirculoBtn.addEventListener ("click", () => { escondidinho(); circuloform.style.display = "block"; Resultadodiv.style.display = "";});
TrapezioBtn.addEventListener ("click", () => { escondidinho(); trapezioform.style.display = "block"; Resultadodiv.style.display = "";});

async function Post(url, dados) {
 try {
    const resposta = await fetch(url, {
        method: 'POST',
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(dados)
     });
    if(!resposta.ok){
        const erro = await resposta.json().catch(()=> null);
        throw new Error(erro?.message || `Erro ao processar a requisição: ${resposta.status}`);
    }
    return await resposta.json();
 } catch (error){
    throw error
 }
}
//lembrar o henrique de colocar o endereço da API no fetch
quadradoform.addEventListener("submit", async (e) => {
    e.preventDefault()
    const LadoA = Number(document.getElementById("LadoA").value)
    const LadoB = Number(document.getElementById("LadoB").value)

    if (!(LadoA > 0 && LadoB > 0)) return Resultadodiv.textContent = "Adicione valores válidos"
    Resultadodiv.textContent = "Calculando"
    
    try { //colocar o endereço da tua Api nessa parte de ''Await Post...''. ONde tem o "" tendeu?
       const data = await Post("", {LadoA, LadoB});
        Resultadodiv.textContent = `A área do quadrado é ${data.area}`;
    } catch (erro){
        Resultadodiv.textContent = `Erro: ${erro.message}`;
    }
})
trianguloform.addEventListener("submit", async (e) => {
    e.preventDefault();
    const base = Number(document.getElementById("base").value);
    const altura = Number(document.getElementById("altura").value);

    if (!(base > 0 && altura > 0)) return Resultadodiv.textContent = "Adicione valores válidos"
    Resultadodiv.textContent = "Calculando..."

    try {
        const data = await Post("", {base, altura});
        Resultadodiv.textContent = `A área do triângulo é ${data.area}`;
    } catch (erro){
        Resultadodiv.textContent = `Erro: ${erro.message}`;
    }
})
circuloform.addEventListener("submit", async (e) => {
    e.preventDefault()
    const raio = Number(document.getElementById("raio").value);

    if (!(raio > 0)) return Resultadodiv.textContent = "Adicione um valor válido"
    Resultadodiv.textContent = "Calculando..."

    try {
        const data = await Post("", {raio})
        Resultadodiv.textContent = `A área do círculo é ${data.area}`
    } catch (erro){
        Resultadodiv.textContent = `Erro: ${erro.message}`
    }
})
trapezioform.addEventListener("submit", async (e) => {
    e.preventDefault()
    const baseMaior = Number(document.getElementById("baseMaior").value)
    const baseMenor = Number(document.getElementById("baseMenor").value)
    const alturaTrapezio = Number(document.getElementById("alturaTrapezio").value)

    if (!(baseMaior > 0 && baseMenor > 0 && alturaTrapezio > 0)) return Resultadodiv.textContent = "Adicione valores válidos"
    Resultadodiv.textContent = "Calculando..."

    try {
        const data = await Post("", {baseMaior, baseMenor, alturaTrapezio});
        Resultadodiv.textContent = `A área do trapézio é ${data.area}`
    } catch (erro){
        Resultadodiv.textContent = `Erro: ${erro.message}`
    }
})