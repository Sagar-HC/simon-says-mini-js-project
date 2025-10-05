let gamesqn = [];
let usersqn = [];

let btns = ["red","blue", "green", "yellow"];

let h3 = document.querySelector("h3");

let started = false;
let lvl = 0;

function reset(){
    started = false;
    usersqn = [];
    gamesqn = [];
    lvl = 0 ;
};

document.addEventListener("keypress",function(){
    if (started == false){
        console.log("started");
        started = true;
        levelup();
    }
})
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");

    },250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelup(){

    lvl++;
    
    h3.innerText =`level${lvl}`;

    let randidx = Math.floor(Math.random()*3);
    let randcolor = btns[randidx];
    let randbtn = document.querySelector(`.${randcolor}`);
    gameflash(randbtn);
    gamesqn.push(randcolor);
    usersqn = [];
    
};
function checkans(idx){
    

    if(usersqn[idx] == gamesqn[idx]){
        if(usersqn.length    == gamesqn.length){
         setTimeout(levelup,1000);
        }
    }else{h3.innerHTML = `Game over your score is <b>${lvl}</b><br>
    press any key to start again`;
    reset();
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
    },200);
};

};

function btnPress(){
 let btn = this;
 userflash(btn);
 let usercolor = btn.getAttribute("id");
 usersqn.push(usercolor); 
 checkans(usersqn.length-1);

};

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns){
btn.addEventListener("click", btnPress);
}; 


