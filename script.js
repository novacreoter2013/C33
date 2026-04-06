var myform = document.getElementById("myform");
var myinput = document.getElementById("myinput");
var myitem = document.getElementById("myitem");

myform.addEventListener ("submit",
    function(event){
        event.preventDefault();
        createitem(myinput.value);
    })

    function createitem(inputitem){
       var items = `<li>${inputitem}
<button onclick="deleteElement(this)">Delete</button> </li>`
        myitem.insertAdjacentHTML("beforeend", items);
        myinput.value = "";
        myinput.focus();
    }

    function deleteElement(elementtoDelete){
        elementtoDelete.parentElement.remove()
     
    }
