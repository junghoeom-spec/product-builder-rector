let isDrawing = false;
let historyCount = 0;

function getBallClass(num) {
  if (num <= 10) return 'range-1';
  if (num <= 20) return 'range-2';
  if (num <= 30) return 'range-3';
  if (num <= 40) return 'range-4';
  return 'range-5';
}

function getRandomNumbers() {
  const nums = [];
  while (nums.length < 6) {
    const n = Math.floor(Math.random() * 45) + 1;
    if (!nums.includes(n)) nums.push(n);
  }
  return nums.sort((a, b) => a - b);
}

function drawLotto() {
  if (isDrawing) return;
  isDrawing = true;

  const drawBtn = document.getElementById('drawBtn');
  const resetBtn = document.getElementById('resetBtn');
  const container = document.getElementById('ballsContainer');

  drawBtn.disabled = true;
  resetBtn.style.display = 'none';

  const numbers = getRandomNumbers();

  // 공 초기화 (placeholder로)
  container.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const ball = document.createElement('div');
    ball.className = 'ball placeholder';
    ball.textContent = '?';
    container.appendChild(ball);
  }

  // 순서대로 하나씩 공 등장
  numbers.forEach((num, i) => {
    setTimeout(() => {
      const balls = container.querySelectorAll('.ball');
      const ball = balls[i];
      ball.className = `ball ${getBallClass(num)} animate`;
      ball.textContent = num;

      setTimeout(() => ball.classList.remove('animate'), 500);

      if (i === 5) {
        setTimeout(() => {
          drawBtn.disabled = false;
          resetBtn.style.display = 'inline-block';
          isDrawing = false;
          addHistory(numbers);
        }, 400);
      }
    }, i * 400);
  });
}

function resetLotto() {
  const container = document.getElementById('ballsContainer');
  const resetBtn = document.getElementById('resetBtn');

  container.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const ball = document.createElement('div');
    ball.className = 'ball placeholder';
    ball.textContent = '?';
    container.appendChild(ball);
  }

  resetBtn.style.display = 'none';
}

function addHistory(numbers) {
  historyCount++;
  const list = document.getElementById('historyList');

  const emptyMsg = list.querySelector('.empty-history');
  if (emptyMsg) emptyMsg.remove();

  const now = new Date();
  const timeStr = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const item = document.createElement('li');
  item.className = 'history-item';

  const ballsHtml = numbers.map(n =>
    `<div class="mini-ball ${getBallClass(n)}">${n}</div>`
  ).join('');

  item.innerHTML = `
    <span class="history-num">${historyCount}</span>
    <div class="history-balls">${ballsHtml}</div>
    <span class="history-time">${timeStr}</span>
  `;

  list.insertBefore(item, list.firstChild);
}

// 초기 빈 기록 메시지
window.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('historyList');
  const empty = document.createElement('p');
  empty.className = 'empty-history';
  empty.textContent = '아직 추첨 기록이 없습니다.';
  list.appendChild(empty);
});
