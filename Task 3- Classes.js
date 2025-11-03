class Egg{
    static #eggCounter=0;
    static #collectedEggs=0;
    #intervalId;
    #top;
    #left;
    constructor()
    {
        this.egg=document.createElement("img");
        this.#left=Math.random() * window.innerWidth-this.egg.width;
        this.egg.style.left=`${this.#left}px`;
        this.#top=0;
        this.egg.style.top="0px";
        this.egg.src="egg.png";
        this.egg.classList.add("egg");
        document.body.appendChild(this.egg);
        console.log(this.egg.width, window.innerWidth);
        Egg.#eggCounter++;
    }


    static get eggCounter(){
        return Egg.#eggCounter;
    }
    static get collectedEggs(){
        return Egg.#collectedEggs;
    }
    static incrementCollectedEggs(){
        this.#collectedEggs++;
    }



    get left(){
        return this.#left;
    }

    get top(){
        return this.#top;
    }

    get height(){
        return this.egg.height;
    }

    get width(){
        return this.egg.width;
    }
    
    dropEgg()
    {
        this.#intervalId=setInterval(() => {
            this.#top+=10;
            this.egg.style.top=`${this.#top}px`;
            if(this.#top>=window.innerHeight-this.egg.height)
                clearInterval(this.#intervalId);
            console.log(this.#top);
            console.log(this.egg.style.top);
            
        }, 50);
        return this.#intervalId;
    }

    hideEgg(){
        this.egg.classList.add("hideElement");
    }

    breakEgg(){
        this.egg.src="brokenEgg.png";
    }
}
class Basket{
    #left;
    constructor(){
        this.basket=document.createElement("img");
        this.#left=(window.innerWidth-this.basket.width)/2;
        this.basket.style.left=`${this.#left}px`;
        this.basket.style.bottom="0px";
        this.basket.src="basket.png";
        this.basket.classList.add("basket");
        document.body.appendChild(this.basket);
    }

    
    get left(){
        return this.#left;
    }

    get height(){
        return this.basket.height;
    }

    get width(){
        return this.basket.width;
    }

    moveLeft(){
        this.#left-=25;
        this.basket.style.left=`${this.#left}px`;
    }

    moveRight(){
        this.#left+=25;
        this.basket.style.left=`${this.#left}px`;
    }

}