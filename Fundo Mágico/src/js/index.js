document.addEventListener("DOMContentLoaded", function(){
    const form = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description")
    form.addEventListener("submit", async function (event) {
       event.preventDefault(); // Evita o recarregamento da página do site 
       
       const codigoHtml = document.getElementById("html-code");
       const codigoCss = document.getElementById("css-code");
        const secaoPreview = document.getElementById("preview-section");

       const descricao = descricaoInput.value.trim();

       if(!descricao){
        return;
       }
       console.log(descricao) //valor digitado pelo usuário
       mostrarCarregamento(true);

       try{
        const resposta = await fetch("https://vilvert.app.n8n.cloud/webhook/fundo-magico", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ descricao })
        })

        const dados = await resposta.json();
        console.log(dados)

        codigoHtml.textContent = dados.html || "";
        codigoCss.textContent = dados.css || "";

        secaoPreview.style.display = "block";
        secaoPreview.innerHTML = dados.html || "";

        let tagEstilo = document.getElementById("estilo-dinamico")
        if(tagEstilo){
            tagEstilo.remove();
        }
         
        if(dados.css){
            tagEstilo = document.createElement("style");
            tagEstilo.id = "estilo-diamico"
            tagEstilo.textContent = dados.css;
            document.head.appendChild(tagEstilo);
        } 


       }catch(error){
        console.error("Erro ao enviar a requisição:", error);
        codigoHtml.textContent = "Erro ao gerar o HTML, tente novamente.";
        codigoCss.textContent = "Erro ao gerar o CSS, tente novamente."
        
       }finally{
        mostrarCarregamento(false);
       }
    });
    function mostrarCarregamento(estaCarregando) {
        const botaoEnviar = document.getElementById('generate-btn');
        if(estaCarregando){
            botaoEnviar.textContent = 'Carregando Background...';
        }else{
            botaoEnviar.textContent = "Gerar Background Mágico";
        } // indicador de carregamento 
    }

});