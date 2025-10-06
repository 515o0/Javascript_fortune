// JavaScript
console.log('Hello world!');
const drawButton = document.querySelector('#drawButton');
const resultDisplay = document.querySelector('#resultDisplay');

// ボタンがクリックされたら、動作させる
drawButton.addEventListener('click', () => {
  //動作を記述
   // 0から1未満のランダムな数字を生成する
    const randomNumber = Math.random();

   console.log(randomNumber); // ランダムな数字をコンソールに表示する（確認用）

    // 既存のクラスを削除
    resultDisplay.className = '';
    document.body.className = '';

      // 0.2 未満だったら
    if (randomNumber < 0.2) {
        resultDisplay.textContent = '大吉';
        document.body.classList.add('daikichi');

    } else if (randomNumber < 0.4) {
        resultDisplay.textContent = '中吉';
        document.body.classList.add('chukichi');

    } else if (randomNumber < 0.6) {
        resultDisplay.textContent='小吉';
        document.body.classList.add('syokichi');

    }else if(randomNumber<0.8){
        resultDisplay.textContent='吉';
        document.body.classList.add('kichi')
  
    }else{
        resultDisplay.textContent='凶';
        document.body.classList.add('kyo');
    }

    });
