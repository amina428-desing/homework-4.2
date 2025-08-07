const gmailInput = document.getElementById('gmail_input'); 
const gmailButton = document.getElementById('gmail_button'); 
const gmailResult = document.getElementById('gmail_result');

function showResult(meassage, type){
    gmailResult.innerText = meassage

    if (
        type === "error"
    ){
        gmailResult.style.color = "red"
    }
    else{
        gmailResult.style.color = "green"
    }
    
} 



gmailButton.addEventListener('click', function() {
    
    const email = gmailInput.value.trim();
    
    
    if (email === '') {
        showResult(' Введите email!', 'error');
        return;

    }
    
    
    if (isValidGmail(email)) {
        showResult(' Правильный Gmail!', 'success');
    } else {
        showResult(' Неверный Gmail!', 'error');
    }
});


function isValidGmail(email) {
    
    const gmailRegex = /^[\w\.]+@gmail\.com$/i;
    return gmailRegex.test(email);
}

//-------------------------------------------------------------------------

const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');


let positionX = 0; 
let positionY = 0; 
let direction = 'right'; 


function move() {
    
    if (direction === 'right') {
        positionX += 1;
        childBlock.style.left = positionX + 'px';
        
        
        if (positionX >= parentBlock.offsetWidth - childBlock.offsetWidth) {
            direction = 'down';
        }
    }
    
    
    else if (direction === 'down') {
        positionY += 1;
        childBlock.style.top = positionY + 'px';
        
        
        if (positionY >= parentBlock.offsetHeight - childBlock.offsetHeight) {
            direction = 'left';
        }
    }
    
    
    else if (direction === 'left') {
        positionX -= 1;
        childBlock.style.left = positionX + 'px';
        

        if (positionX <= 0) {
            direction = 'up';
        }
    }
    
   
    else if (direction === 'up') {
        positionY -= 1;
        childBlock.style.top = positionY + 'px';
        
        
        if (positionY <= 0) {
            direction = 'right';
        }
    }
    
    
    setTimeout(move, 10);
}


move()



const secondsBlock = document. querySelector (  '#seconds')
const startBtn = document. querySelector (  '#start')
const stopBtn = document. querySelector ( '#stop')
const resetBtn = document. querySelector ('#reset')


let seconds = 0
let interval = null


startBtn.onclick = () => {
    if (interval === null) {
        interval = setInterval(  () => {
           seconds++
           secondsBlock. innerText = seconds
        }, 1000)
    }
}
stopBtn.onclick = () => {
    clearInterval(interval)
    interval = null
}


resetBtn.onclick = () => {
    clearInterval(interval)
     seconds = 0
     secondsBlock.innerText = seconds
     interval = null
}