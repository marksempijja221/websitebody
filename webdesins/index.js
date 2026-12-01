const images = 
            ["images/myother.png", 
            
            "images/meincomp.png", 
             
            ];
let myimg = document.querySelector(".imgdp");
myimg.src= images[0];
let next = document.getElementById("next");
let prev = document.getElementById("prev");
let counter =0;
next.addEventListener('click',()=>{
    if(counter>=images.length){
        counter=images.length-1;
    }
    myimg.src = images[counter];
    counter++;

});
prev.addEventListener('click',()=>{
    if(counter==0){
        counter=1;
    }
    counter--;
    myimg.src = images[counter];
});
