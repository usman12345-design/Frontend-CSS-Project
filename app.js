
const togglebutton = document.querySelector('.togle-btn'); 

const sidebar =document.getElementById('sidebar')

function togglesidebar(){
    sidebar.classList.toggle('close')
    togglebutton.classList.toggle('rotate')

CloseAllSubMenu()
}

function togglesubmenu(button){

    if(!button.nextElementSibling.classList.contains('show')){
     CloseAllSubMenu()
    }



    button.nextElementSibling.classList.toggle('show')

  let arrow = button.querySelector(".arrow");
  arrow.classList.toggle("rotate");
/* for opening side bar when button for dropdown e.g create.is clicked*/
  if(sidebar.classList.contains('close')){
    sidebar.classList.toggle('close')
    togglebutton.classList.toggle('rotate')
  }
}

function CloseAllSubMenu(){
    Array.from(sidebar.getElementsByClassName('show')).forEach(ul =>{
    ul.classList.remove('show')
    ul.previousElementSibling.classList.remove('rotate')
  })
}
