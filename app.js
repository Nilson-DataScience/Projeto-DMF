let professores,alunos;

const texto  =  document.getElementById("texto")

const texto2  =  document.getElementById("texto2")

professores  = {
    1: {
        nome: "Nilson",
        overall: 99    },
    2: {
        nome: "Ismael",
        overall: 90    },
    3: {
        nome: "Lucas",
        overall: 90    },
    4: {
        nome: "Hudson",
        overall: 90    },
    5: {
        nome: "???",
        overall: 90    }}

alunos = {
    1: {
        nome: "???",
        overall: 70    },
    2: {
        nome: "???",
        overall: 90    },
    3: {
        nome: "???",
        overall: 90    },
    4: {
        nome: "???",
        overall: 90    },
    5: {
         nome: "???",
        overall: 90    }

}
//Coletar a média dos times


function acharMedia(time){
  let media = 0
  for(let k = 1;k<6;k++){
  media += time[k].overall
  
}
  return media/5
}


//Regra de 3

function regra3(time,time2,num){
  let prof = false;
  let alu = false;
  let porcentagem = 0;
  if(time>time2){
    prof = true;
    porcentagem = Math.round(100-((time2*100)/time)); 
    //Conferir porcentagem na sala
  }else{
    alu = true;
    porcentagem = Math.round(100-((time*100)/time2));
    
  }
  if(alu === true){
    return vencedor(num,porcentagem = porcentagem,alu = alu)
    
  }
  if(prof === true ){
    console.log(porcentagem)
    return vencedor(num,porcentagem = porcentagem,prof = prof)
  }
  
}


function vencedor(num,porcentagem,
                   prof = null,alu =null){
  let loser = null
  let winner = null;
  let vitoria;
  if(prof !== null){
    
    winner = "professor";
    loser = "Aluno";
    
  }
  if(alu !== null){
    winner = "Aluno";
    loser = "professor";
  }
  // logic 
    if(porcentagem < 10){
      if(num <= 60){
        vitoria = true;
      }      
     }
    if(porcentagem > 10 && porcentagem > 30){
     if(num <= 60){
        vitoria = true;
     }
    }
    if(porcentagem > 30 && porcentagem < 50){
     if(num <= 85){
        vitoria = true;
     }}
    if(porcentagem > 50 && porcentagem < 80){
     if(num <= 90){
        vitoria = true;
     }}
    if(porcentagem > 80 && porcentagem < 90){
     if(num <= 95){
        vitoria = true;
     }
    }
    if(porcentagem > 90 && porcentagem < 100){
     if(num <= 100){
        vitoria = true;
     }
  }
    texto.innerHTML = `Vencedor é o ${vitoria === true ? winner : loser}`;
   

}
  

function game (){
    let num = Math.floor(Math.random() * (100 - 1 + 1)) + 1
    regra3(acharMedia(professores),acharMedia(alunos),num)
}












  

