import {
  createPageHeader,
  createCard,
  createSpan,
  createImage,
  addImageNavigationClickHandler,
} from '../../scripts/dom.js';


const gallery = document.querySelector('#vehicles-gallery');
const main = document.querySelector('main');

const initApp = () => {
  const pageHeader = createPageHeader(
    'Våra aktuella bilar',
    'h1',
    'page-title center mt-3 center-text',
  );

  main.insertAdjacentElement('beforebegin', pageHeader);

  //main.prepend(pageHeader)
  //const vehicles = listAllVehicles()

  /*
  const url = 'http://localhost:3000/vehicles/'

  fetch(url).then(response =>
  response.json().then(data => displayVehicles(data))
); */

  getAllVehicles()
  
};

const getAllVehicles = async () => {
  const url = 'http://localhost:3000/vehicles/'

  const response = await fetch(url)
  console.log('RESPONSE', response)
  const data = await response.json()
  console.log('DATA', data)
  displayVehicles(data)
}

const displayVehicles = (vehicles) => {
  vehicles.map((vehicle) => {
    const card = createCard();
    const info = createSpan(
      `${vehicle.manufacturer} ${vehicle.model}`,
      'image-info',
    );
    const image = createImage(vehicle.imageUrl, vehicle.model, vehicle.id);
    card.appendChild(image);
    card.appendChild(info);
    gallery.appendChild(card);

    const images = Array.from(document.querySelectorAll('.card img'));
    addImageNavigationClickHandler(images, '../vehicle/vehicle-details.html');
  });
};

document.addEventListener('DOMContentLoaded', initApp);