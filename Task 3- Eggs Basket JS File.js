// window.addEventListener('load', function(){
//     let startGameButton=this.document.createElement("button");
//     this.document.body.appendChild(startGameButton);
//     startGameButton.innerText="Start Game";
//     startGameButton.classList.add("startGame")

//     startGameButton.onclick=function(){
//         startGameButton.remove();
//         let basket=new Basket;

//         let startGame=setInterval(()=>{
//             let egg=new Egg;
//             let eggFallingIntervalId=egg.dropEgg();
//             let checkEggInBasket;

//             window.onkeydown=function(event){
//                 if(event.key==="Escape")
//                     clearInterval(startGame);
//                 else
//                 {
//                     window.onkeydown=function(event){

//                         clearInterval(checkEggInBasket);

//                         checkEggInBasket=setInterval(() => {
//                             console.log(egg.top);//570
//                             console.log(basket.height);//150
//                             if(egg.top>=window.innerHeight-(basket.height*1.20))
//                             {
//                                 let basketMinRange=basket.left-egg.width*0.75;
//                                 let basketMaxRange=basket.left+basket.width+egg.width*0.75;

//                                 console.log(egg.left);
//                                 console.log(basketMinRange);
//                                 console.log(basketMaxRange);

//                                 if(egg.left>=basketMinRange && egg.left<=basketMaxRange)
//                                 {
//                                     clearInterval(eggFallingIntervalId);
//                                     setTimeout(() => {
//                                         egg.hideEgg();
//                                     }, 500);
//                                     clearInterval(checkEggInBasket);
//                                     return;
//                                 }
//                                 else if(egg.top>=window.innerHeight-egg.height)
//                                 {
//                                     clearInterval(checkEggInBasket);
//                                     egg.breakEgg();
//                                     return;
//                                 }

//                             }
//                         }, 50);

//                         if(event.key==="ArrowRight")
//                             basket.moveRight();
//                         else if(event.key==="ArrowLeft")
//                             basket.moveLeft();
//                     }
//                 }
//             }
//         }, 2000);
//     };


// })


























window.addEventListener('load', function(){
    console.log(Egg.collectedEggs);
    
    let startGameButton=this.document.createElement("button");
    this.document.body.appendChild(startGameButton);
    startGameButton.innerText="Start Game";
    startGameButton.classList.add("startGame")

    startGameButton.onclick=function(){
        startGameButton.remove();
        let basket=new Basket;
        let gameRunning = true;


        let startGame=setInterval(()=>{
            if(!gameRunning)
                return;

            let egg=new Egg;
            let eggFallingIntervalId=egg.dropEgg();
            let checkEggInBasket;
            checkEggInBasket=setInterval(() => {
                if(egg.top>=window.innerHeight-(basket.height*1.20))
                {
                    let basketMinRange=basket.left-egg.width*0.75;
                    let basketMaxRange=basket.left+basket.width+egg.width*0.75;

                    if(egg.left>=basketMinRange && egg.left<=basketMaxRange)
                    {
                        Egg.incrementCollectedEggs();
                        clearInterval(eggFallingIntervalId);
                        setTimeout(() => {
                            egg.hideEgg();
                        }, 500);
                        clearInterval(checkEggInBasket);
                    }
                    else if(egg.top>=window.innerHeight-egg.height)
                    {
                        clearInterval(checkEggInBasket);
                            egg.breakEgg();
                    }

                }
            }, 50);
        }, 2000);

        window.onkeydown = function (event) {
            if (event.key === "Escape") 
            {
                gameRunning = false;

                let scoreBannerID=setTimeout(()=>{
                    let score=document.createElement("div");
                    document.body.appendChild(score);
                    score.classList.add("score");
                    score.innerHTML=`Score</br> ${Egg.collectedEggs} / ${Egg.eggCounter}`;
                }, 3500);

                clearInterval(startGame);
            }
            else if(event.key==="ArrowRight")
                basket.moveRight();
            else if(event.key==="ArrowLeft")
                basket.moveLeft();
        };
    };
});

