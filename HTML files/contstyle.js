

// // let paras = document.querySelector(".con1");

// let mydiv = document.getElementsByClassName("asd");
// function alertpara(event){
    
//     alert(" no more pages" + event.target.textContent);
// }

// mydiv.addEventListener("click",alertpara);


function showAlert(event){
    event.preventDefault();

    if(confirm("Do you want to stay on this page ?")){
        console.log("user choose to stay");
    }
    else{
        console.log("user choose to leave")
    }
}






// let mydiv = document.querySelector("con1");

// function alertpara(event) {
//     alert("No more pages: " + event.target.textContent);
// }

// mydiv.addEventListener("click", alertpara);

// for (let i = 0; i < 6; i++) {

//     let para = mydiv[i];
//     para.addEventListener("click", alertpara);
// }
