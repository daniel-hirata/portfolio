//scroll-effect
const elements = document.querySelectorAll('.hidden')

const myObserver = new IntersectionObserver( (entries )=> {
    entries.forEach( (entry) => {
        if(entry.isIntersecting){
            entry.target.classList.add('sh')
        } else{
            entry.target.classList.remove('sh')

        }
    })
})

elements.forEach((element)=> myObserver.observe(element))

//contact
function submitforcontact(event){
    event.preventDefault()
    const nome = document.getElementById('nome').value;
    const mail = document.getElementById('e-mail').value;
    const telefone = document.getElementById('telefone').value;
    const mensagem = document.getElementById('mensagem').value;
    const numero = '5518996683014'

    const text = `Olá! Me chamo ${nome} ... ${mensagem}...Meu e-mail: ${mail} e meu n° de telefone é ${telefone}`
    const msgFormatada = encodeURIComponent(text)

    const url= `https://wa.me/${numero}?text=${msgFormatada}`
  
    window.open(url, '_blank')

}


//year-footer
document.getElementById('current-year').textContent = new Date().getFullYear();
        // Restante do script permanece similar