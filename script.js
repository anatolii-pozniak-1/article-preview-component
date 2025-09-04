const sharePopup = document.getElementById('share-popup'); // retrieves an element with the given ID
const shareButton = document.getElementById('share-button'); // retrieves an element with the given ID
shareButton.onclick = () => {
    sharePopup.style.display = 'flex';
}