async function gerarCodigo(){
    console.log("Clicou no botão");
    let textarea = document.querySelector(".texto-pagina"); //documrnt=  html, querySelector=seleciona o elemento,

    console.log(textarea.value);

   let prompt = `Você é um designer web premiado e Programador. 
Crie uma landing page COMPLETA e VISUALMENTE IMPRESSIONANTE para o negócio descrito.

                    Regras de resposta:
                    - Responda SOMENTE com HTML e CSS puros
                    - Não use crases, markdown ou explicações
                    - Não use tags <img>

                    Identidade visual (capriche e surpreenda):
                    - Invente uma paleta de cores única que combine com a essência do negócio
                    - Escolha uma Google Font marcante via @import
                    - Use emojis grandes no lugar de imagens
                    - Use CSS moderno: gradientes, sombras, animações sutis, layout generoso, tipografia forte

                    Estrutura da página:
                    - Header com nome do negócio e menu
                    - Hero impactante com título, subtítulo e botão CTA
                    - Seção de diferenciais com emojis
                    - Depoimento de cliente
                    - Footer com contato

Todo o conteúdo em português, criativo e específico para o negócio.`




 
    //fetch- serve para buscar dados na internet

    let resposta = await fetch ("https://api.groq.com/openai/v1/chat/completions", {
method: "POST",
headers: {
    "Content-Type": "application/json",
    "Authorization" : "Bearer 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"

},
    body: JSON.stringify({
         "model": "llama-3.3-70b-versatile",
          "messages": [
           {
             "role": "user",    //role= oq usuario quer
             "content": textarea.value
           },
           {
             "role": "system",
             "content": prompt 
           }
         ],
    })

    
})  
     
    let dados = await resposta.json()
    //await: espera
    //async: aviso que sairei
    //JSON - formato da internet,
    let resultado = dados.choices[0].message.content

   let espacoCodigo = document.querySelector(".bloco-codigo")
   let espacoSite = document.querySelector(".bloco-site")

   espacoCodigo.textContent = resultado
   espacoSite.srcdoc = resultado

   console.log(resultado)
}

let chave = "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"; //chave da api do chatgpt