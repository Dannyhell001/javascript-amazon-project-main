
  const modal = document.querySelector('.js-pop')
  const loginbtn = document.querySelector('.js-login-btn')


  
  const password = '1234';
  const userName001 = 'Niel_voss';


   function getDetails() {

      const input = document.querySelector('.js-input').value;
       const userName = document.querySelector('.js-username').value;
   
    if (input === password && userName === userName001) {
      console.log('hey there!')
    
  } else if (input !== password || userName !== userName001) {
  console.log('wrong!')

    const block = document.createElement('div')
    block.innerHTML = `<p>
        <div class="js-pop">
          <div id="modal" popover="auto" class="glass-container">
            <h2>wrong password!</h2>
            <button popovertarget="modal" class="login-btn">close</button>
          </div>
    </div>
    </p>`
    modal.appendChild(block)
      }
}

loginbtn.addEventListener('click', getDetails);


      