const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    enemy: document.querySelector(".enemy"),
    timeLeft: document.querySelector("#time-left"),
    score: document.querySelector("#score"),
  },
  values: {
    gameVelocity: 1000,
    hitPosition: 0,
    result: 0,
    curretTime: 60,
  },
  actions: {
    timerId: setInterval(randomSquare, 1000),
    countDownTimerId: setInterval(countDown, 1000),
  },
};
/*timer do jogo*/
function countDown() {
  state.values.curretTime--;
  state.view.timeLeft.textContent = state.values.curretTime;

  if (state.values.curretTime <= 0) {
    clearInterval(state.actions.countDownTimerId);
    clearInterval(state.actions.timerId);
    alert("Game Over! O seu resultado foi: " + state.values.result);
  }
}
/*função do audio*/
function playSound(audioName) {
  let audio = new Audio(`./src/audios/${audioName}.m4a`);
  audio.volume = 0.2;
  audio.play();
}
/*Função que vai sortear um quadrado aleatório e vai adicionar o inimigo, 
pra comparar com quadrado clicado*/

/*percorre todos os quadrados e remove a classe inimigo*/
function randomSquare() {
  state.view.squares.forEach((square) => {
    square.classList.remove("enemy");
  });
/* sorteia um numero aleatório*/
  let randomNumber = Math.floor(Math.random() * 9);
/*pega um quadrado aleatório*/
  let randomSquare = state.view.squares[randomNumber];
/* adiciona a classe inimigo ao quadrado sorteado*/
  randomSquare.classList.add("enemy");
  state.values.hitPosition = randomSquare.id;
}
/* adiciona um eventode cliques*/
function addListenerHitBox() {
  state.view.squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
      if (square.id === state.values.hitPosition) {
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
        playSound("hit");
      }
    });
  });
}
/*Função para iniciar*/
function initialize() {
  addListenerHitBox();
}

initialize();
