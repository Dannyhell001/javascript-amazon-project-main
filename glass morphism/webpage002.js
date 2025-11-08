 const input = document.querySelector('.digit-001');
    const resultDiv = document.querySelector('.js-result');
    const done = document.querySelector('.prime-done-btn');

    

    function checkForValues(something) {
      if (!something) {
        alert(`Please enter a number`);
        return false;
      }
      return true;
    }

    done.addEventListener('click', () => {
      if (!checkForValues(input.value)) return;

      // clear any old content
      resultDiv.innerHTML = '';

      const block = document.createElement('div');
      block.innerHTML = `
        <p>Good job! Now reverse your number. For example, if you chose 123, it becomes 321. Enter it below in astericks:</p>
        <input placeholder="Enter reversed number" class="reversed-input">
        <button class="done-btn2">Done</button>
        <div class="result-line"></div>
      `;
      resultDiv.appendChild(block);

      const reversedInput = block.querySelector('.reversed-input');
      const nextLine = block.querySelector('.result-line');
      const done2 = block.querySelector('.done-btn2');

      done2.addEventListener('click', () => {
        if (!checkForValues(reversedInput.value)) return;

        const block2 = document.createElement('div');
        block2.innerHTML = `
          <p>Good job! Now subtract your numbers (e.g., 321 - 123). Enter your result below in astericks:</p>
          <input placeholder="Enter result" class="result-input">
          <button class="done-btn3">Done</button>
          <div class="result-line2"></div>
        `;
        nextLine.appendChild(block2);

        const resultInput = block2.querySelector('.result-input');
        const done3 = block2.querySelector('.done-btn3');
        const resultLine2 = block2.querySelector('.result-line2');

        done3.addEventListener('click', () => {
          if (!checkForValues(resultInput.value)) return;

          const block3 = document.createElement('div')
          block3.innerHTML = `<p>👏 Excellent! now reverse and enter the result you got  from the subtraction in the box below in astericks too</p>
          <input placeholder="enter result here" class="result-input003">
          <button class="btn4">Done</button>
          <div class="result-line3"></div>`;
          resultLine2.appendChild(block3);

          

          const input003 = block3.querySelector('.result-input003')
          const newBtn  = block3.querySelector('.btn4')
          const newLine = block3.querySelector('.result-line3')

          newBtn.addEventListener('click', () => {
            if(!checkForValues(input003.value))return

            const block4 = document.createElement('div')
            block4.innerHTML = `<p>
              you've done a great job so far, now add up the result you got  fronm the subtraction to its reverse and i will magically tell you your answer.

              <p>click on the button to see your answer</p>

              <button class="js-magic-button">click here to see magic!</button>

              <div class="js-lastLine"></div>
              </p>`

              newLine.appendChild(block4);

              const magicButton = block4.querySelector('.js-magic-button')
              const lastLine = block4.querySelector('.js-lastLine')

                  magicButton.addEventListener('click', () => {
                    console.log('hello')
                    const newline002 = document.createElement('div')
                    newline002.innerHTML = `
                    <p> hello Daniel your magic result is <h1>1089!</h1>
                    </p>`

                  lastLine.appendChild(newline002)
              })
          })
        });
      });
    });