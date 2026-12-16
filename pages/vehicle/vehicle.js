import { createPageHeader } from '../../scripts/dom.js';
import HttpClient from '../../scripts/httpClient.js'


const detailsArea = document.querySelector('#details-area');
const main = document.querySelector('main');

const initApp = async () => {
  const vehicleId = location.search.split('=')[1];

  try {
    const vehicle = await new HttpClient('vehicles').findVehicle(vehicleId)

    const pageHeader = createPageHeader(
      `${vehicle.manufacturer} ${vehicle.model}`,
      'h1',
      'page-title center-text mt-3',
    );
  

    main.insertAdjacentElement('beforebegin', pageHeader);

    detailsArea.innerHTML = createDisplay(vehicle);
  
  } catch (error) {
    console.log('There are problems')
  }
};

function createDisplay(vehicle) {
  const html = `
    <a class="goback" href="../gallery/gallery.html">
      <i class="fa-regular fa-arrow-left-long"></i>
      Tillbaka
    </a>

    <section class="card">
      <img src="${vehicle.imageUrl}" alt="${vehicle.model}" />
      <div class="info">
        <h2>${vehicle.manufacturer} ${vehicle.model}</h2>
        <div>
          <span>Pris</span>
          <span>${vehicle.value}</span>
        </div>
        <div>
          <span>Årsmodell</span>
          <span>${vehicle.modelYear}</span>
        </div>
        <div>
          <span>Antal km</span>
          <span>${vehicle.mileage}</span>
        </div>
        <h3>Beskrivning</h3>
        <div class="description">${vehicle.description}</div>
      </div>
    </section>
  `;

  return html;
}

document.addEventListener('DOMContentLoaded', initApp);