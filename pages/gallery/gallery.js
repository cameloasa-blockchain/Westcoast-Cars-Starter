// hämta en element som ska manipulera
const gallery = document.querySelector('#vehicles-gallery')

const initApp = () => {
    loadVehicles()
}


//1. läs in alla bilar from externa filer 8database
const loadVehicles = () => {
    //1. läs in alla bilar from externa filer 8database
    const vehicleList = vehicles
    //console.log(vehicleList)
    //2. sckika listan 
    displayVehicles(vehicleList)
}

// 2. bygga lista med bilar 
const displayVehicles = (vehicles) => {
    console.log(vehicles)

    //skapa en ul element
    const ul = document.createElement('ul')

    /*
    for (let vehicle of vehicles){
        const li = document.createElement('li')

        li.textContent = vehicle.manufacturer

        ul.appendChild('li')
    }
    */

    // lägg till ul till section vehicles-gallery
    const createCard = () => {
        const card = document.createElement('section');
        card.classList.add('card');
        return card
    }

    const createSpan = (text, className) => {
        const span = document.createElement('span');
        span.textContent = text;
        span.classList.add(className)
        return span
    }

    vehicles.map((vehicle) => {
        //vi ska skapa en card
        const card = createCard()
        console.log(card)

        //skapa text info om bilen
        const info = createSpan(`${vehicle.manufacturer} ${vehicle.model}`, 'image-info')

        //lägg till info till card

        card.appendChild(info)


        // lägg till card till galery
        gallery.appendChild(card)


    })
    
}

document.addEventListener('DOMContentLoaded', initApp)