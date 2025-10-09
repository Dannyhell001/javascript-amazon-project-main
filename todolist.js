 const todoList = []

      function displayOutput(){
        let listDisplay = '';


        todoList.forEach((todoObject, i) => { //todoObject is for all the items on that array list

          // so we dont  need this => const todoListprime = todoList[i] anymore
               const {name, duedate} = todoObject;

            //const name = listDisplayObject.name;
          //const duedate = listDisplayObject.duedate;

        

          const displayHtml = `

          <div>${name}</div> 
          <div>${duedate}</div>
            <button class="delete-button js-delete-button">delete</button>

            `
          listDisplay +=displayHtml//to display the next array when needed
        })
         
         
          document.querySelector('.js-output').innerHTML = listDisplay
          
          document.querySelectorAll('.js-delete-button').forEach((deleteButton, i) => {
          deleteButton.addEventListener('click', () => {
            todoList.splice(i, 1);
           displayOutput();
          });
        }) 
      }
      
        document.querySelector('.js-addbutton002').addEventListener(('click'), () =>{getInput()})

      ;
     
      

       

      function getInput(){
       const input = document.querySelector('.js-input')
       const inputPrime = input.value.trim()

       const dateInput = document.querySelector('.js-duedate')
       const duedateprime = dateInput.value //now its going to push an object in the display

       
       todoList.push({
        
        name : inputPrime,
        duedate : duedateprime
       });
       

       input.value = '';
      }
      
      
      

      

      