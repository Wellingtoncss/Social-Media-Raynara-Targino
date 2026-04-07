let imgSlider = document.querySelectorAll('.slider-container .slider-box');
let btnProx  = document.querySelector('#proxima');
let btnAnter  = document.querySelector('#anterior');
let btnNav = document.querySelectorAll('.btn-nav-box .btn-nav');

let contadorImg = imgSlider.length;
let imgAtiva = 0;

btnProx.addEventListener('click', ()=>{
    imgAtiva++;
    if(imgAtiva >= contadorImg){
        imgAtiva = 0;
    }
    mostrarSlider();
})

btnAnter.addEventListener('click', ()=>{
    imgAtiva--;
    if(imgAtiva < 0){
        imgAtiva = contadorImg - 1;
    }

    mostrarSlider();
})

function mostrarSlider(){
    let antigaImg = document.querySelector('.slider-container .slider-box.ativo');
    let antigoBtnNav = document.querySelector('.btn-nav-box .btn-nav.ativo');

    antigaImg.classList.remove('ativo');
    antigoBtnNav.classList.remove('ativo');
    
    imgSlider[imgAtiva].classList.add('ativo')
    btnNav[imgAtiva].classList.add('ativo')
}

btnNav.forEach((btn, indice)=>{
    btn.addEventListener('click', ()=>{
        imgAtiva = indice;
        mostrarSlider()
    })
})

//VIDEOS
let videoContainers = document.getElementsByClassName("v-container")

for (let vc of videoContainers){
    //console.log(vc);

    let src = vc.dataset.source;

    let video = document.createElement("video");
    video.className = "video"
    video.src = src;
}

var video = document.querySelectorAll('video')

video.forEach(play => play.addEventListener('click', () =>{
    play.classList.toggle('active');

    if(play.paused){
        play.play();   
    }else{
        play.pause();
        play.currentTime = 0;
    }

}));





