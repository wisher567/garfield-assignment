const select = document.getElementById("characters");
const image = document.getElementById("displayImage");

select.addEventListener("change", function(){

    if(select.value === "Garfield"){
        image.src = "images/Garfield.png";
    }

    else if(select.value === "Odie"){
        image.src = "images/Odie.png";
    }

    else if(select.value === "Nermal"){
        image.src = "images/Nermal.png";
    }

    else if(select.value === "Pooky"){
        image.src = "images/Pooky.png";
    }

    else if(select.value === "Jon"){
        image.src = "images/Jon.png";
    }

});
