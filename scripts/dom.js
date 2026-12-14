export const createPageHeader = (text, headerType, classes) => {
    const header = document.createElement(headerType)
    header.setAttribute('class', classes)
    header.textContent = text
    return header

}
// lägg till ul till section vehicles-gallery
export const createCard = () => {
    const card = document.createElement('section');
    card.classList.add('card');
    return card
}

    // create span 
export const createSpan = (text, className) => {
    const span = document.createElement('span');
    span.textContent = text;
    span.classList.add(className)
    return span
    }

    // function för tt lägga till img bilen
export const createImage = (imageUrl, alt, id) => {
    const image = document.createElement('img')
    image.setAttribute('src',imageUrl)
    image.setAttribute('alt', alt)
    image.setAttribute('id', id)
    //image.setAttribute('data-id', id)
    return image
}

//lägg till en click händelse till varje bild
export const addImageNavigationClickHandler = (images, url) => {

    images.map((image) => {
        // hämta ut id fron bilden
        const id = image.getAttribute('id')

        //lääg till click
        image.addEventListener('click', () => {
            //navigera till en ny sida
        location.href = `${url}?vehicleId=${id}`
        })

    })
}