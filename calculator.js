

let calculation =  JSON.parse(localStorage.getItem('calculation'))||'';



function updateCalculation(value){
  calculation+=value;
 displayCalculation();
 saveToStorage();
}


function evalCalculation(){
  calculation=eval(calculation);
  displayCalculation();
  saveToStorage();
 
}

function displayCalculation(){
  document.querySelector('.js-result').innerHTML=calculation;
  saveToStorage();
}

const values=document.querySelectorAll('.value');

values.forEach(button=>{
  button.addEventListener('click', ()=>{
    updateCalculation(Number(button.innerHTML));
  });
});

const operators=document.querySelectorAll('.operators');

operators.forEach(operator=>{
  operator.addEventListener('click', ()=>{updateCalculation(String(operator.innerText))

  });

  
});

document.querySelector('.eval').addEventListener('click',()=>{
  evalCalculation();
});


function clearCalcs(){
  calculation='';

  displayCalculation();
  saveToStorage();
}

document.querySelector('.clear').addEventListener('click',()=>{
  clearCalcs();
});

function saveToStorage(){
  localStorage.setItem('calculation', JSON.stringify(calculation));
  
}

saveToStorage();

displayCalculation();


values.forEach(button=>{
  document.addEventListener('keydown', (event)=>{
    if(event.key===button.innerHTML){
    updateCalculation(Number(button.innerHTML));
    }
  });
});

operators.forEach(operator=>{
 document.addEventListener('keydown', (event)=>{
    if(event.key===operator.innerHTML){
    updateCalculation(String(operator.innerText))
    }
  });
});


document.addEventListener('keydown',(event)=>{
  if(event.key==='Backspace')
  {
    clearCalcs();
  }
});


document.addEventListener('keydown',(event)=>{

  if(event.key==='Enter')
  {
    evalCalculation();
  }
});


alert(`You can use your keyboard
Note:
Enter to evaluate and
Backspace to clear`);