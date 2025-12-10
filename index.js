let starscontainer = document.getElementById('stars');
let active = -1

for(let i=0; i<5; i++){
    let starImg = document.createElement('img');
    starImg.src = './star.svg';
    starImg.className = 'star-style';
    starscontainer.appendChild(starImg);

    starImg.addEventListener('mouseover', () => onStarHover(i));
    starImg.addEventListener('mouseleave', onStarOut);
    starImg.addEventListener('click', () => onStarClick(i));

}

let stars = document.querySelectorAll('.star-style'); //??

function onStarHover(i){
    fill(i);
}


function fill(ratingVal){
    for(let i=0; i<5; i++){
        if(i <= ratingVal ){
            stars[i].src = './starcolored.svg';
        }else{
            stars[i].src = './star.svg';
        }
    }
}

function onStarOut(){
    fill(active);
}

function onStarClick(i){
    active = i;
    document.getElementById('display-star-value').innerHTML= i+1;
    fill(active);
}

