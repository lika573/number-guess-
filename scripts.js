const body = document.querySelector('body')
const num = document.querySelector('.num')
const massage =  document.querySelector('.message')
let currentscore = document.querySelector('.score')
const btnagain = document.querySelector('.again');
const highscoremassage = document.querySelector('.highscore')


let secretnumbber = Math.trunc(Math.random() * 20 ) +1
console.log(secretnumbber)

let score = 20
let highscore = 0


const chexkbtn = document.querySelector ('.check')



chexkbtn.addEventListener('click', function (){
   const guess = document.querySelector('.guess').value 
   console.log(guess)
   if(!guess){
    massage.textContent = ' no number'
   }else if (guess == secretnumbber){
    massage.textContent = ' corect answer!'
    body.style.backgroundColor = 'green';
    num.style.width = '200px'
   num.textContent = secretnumbber


      if(score > highscore){
         highscore = score
         highscoremassage.textContent = highscore
      }else if (score < highscore){
         highscore = score
         highscoremassage.textContent = highscore
      }

      



   }else if(guess > secretnumbber) {
    if ( score > 1){
     massage.textContent = ' too high'
     score--
     document.querySelector('.score').textContent = score
    }else {
        massage.textContent = 'you lost the game'
    }
   
   }else if (guess < secretnumbber){
     if( score > 1) {
        massage.textContent = ' too low'
        score--
        document.querySelector('.score').textContent = score
     }else {
        massage.textContent = 'you lost the game'
     }
   }

  
})



btnagain.addEventListener('click',() =>{
   secretnumbber = Math.trunc(Math.random() * 20 ) +1
   score = 20;
   num.textContent = '?';
   currentscore = score;
   console.log(score)
   massage.textContent = 'start guessing ...'
   document.querySelector('.guess').value = '';
   num.style.width = '100px'
   body.style.backgroundColor = '#222'
   
})









 