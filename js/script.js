const form = document.getElementById("empForm");
// Add an event listener for the 'submit' event
form.addEventListener("submit", (event) => {
event.preventDefault();// Prevent the default form submission (page reload)
const formData = new FormData(form);
const ID = formData.get('ID');
const fullName = formData.get('fullName');
const email = formData.get('email');
const ext = formData.get('ext');
const department = formData.get('department');
  for (const [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  }})
  
                    
            
      
       