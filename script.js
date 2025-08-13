
let btn = document.querySelector("button");
let body = document.querySelector('body')

btn.addEventListener('click', function(){
    let img = document.createElement('img');

    let x = Math.random()*100;
    let y = Math.random()*100;
    console.log(x)

    img.setAttribute('src','https://1000logos.net/wp-content/uploads/2016/10/Batman-Logo-2000.png');
    img.style.height = '200px';
    img.style.position = 'absolute';
    img.style.top = x +'%'
    img.style.left = y +'%'
    body.appendChild(img);

});