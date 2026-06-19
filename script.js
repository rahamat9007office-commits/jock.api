const url = "https://official-joke-api.appspot.com/random_joke";
const url2 = "https://official-joke-api.appspot.com/random_joke"
let btn = document.getElementById("getjock");
let jock = document.getElementById("jock");
let jock2 = document.getElementById("jock2");

const jocks = async() => {
    let response = await fetch(url2);
    console.log(response);
    let data = await response.json();
    console.log(data.setup);
    console.log(data.punchline);
    jock.innerText = data.setup;
    jock2.innerText = data.punchline;
    
    
   


}
 btn.addEventListener("click", () => {
    jocks(); // Runs your function
    
});



module.exports = {
  theme: {
    extend: {
      fontFamily: {
        // This creates a custom 'font-poppins' utility class
        poppins: ['Poppins', 'sans-serif'], 
      },
    },
  },
}
