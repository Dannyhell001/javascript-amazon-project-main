
function getDetails() {
  const input = document.querySelector('.js-input').value;
  const userName = document.querySelector('.js-username').value;

  const password = '1234';
  const userName001 = 'Niel_voss';

  if (input === password && userName === userName001) {
    console.log('Welcome!');
    window.location.href="webpage002.html";
  } else if (input !== password || userName !== userName001) {
    console.log('Wrong password or username!');
  }
}

document.querySelector('.js-login-btn').addEventListener('click', getDetails);


      