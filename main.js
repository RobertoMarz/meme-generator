const memeForm = document.querySelector('#memeForm');
const topTextInput = document.querySelector('#topText');
const bottomTextInput = document.querySelector('#bottomText');
const imageUrlInput = document.querySelector('#imageUrl');
const memeHistory = document.querySelector('#memeHistory');

// Create meme and add to history when form is submitted
memeForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const imageUrl = imageUrlInput.value;
    const topText = topTextInput.value;
    const bottomText = bottomTextInput.value;

    // Create meme wrapper
    const meme = document.createElement('div');
    meme.classList.add('meme');
    
    //Create meme image
    const img = document.createElement('img');
    img.classList.add('memeImg');
    img.src = imageUrl;

    //Create top and bottom text divs
    const topTextDiv = document.createElement('div');
    topTextDiv.classList.add('memeTextTop');
    topTextDiv.textContent = topText;

    const bottomTextDiv = document.createElement('div');
    bottomTextDiv.classList.add('memeTextBottom');
    bottomTextDiv.textContent = bottomText;

    //Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('deleteBtn');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';

    // Append elements to meme and then to history
    meme.append(img, topTextDiv, bottomTextDiv, deleteBtn);
    memeHistory.appendChild(meme);

    // Clear form inputs
    topTextInput.value = '';
    bottomTextInput.value = '';
    imageUrlInput.value = '';
});

// Delete meme from history when delete button is clicked
memeHistory.addEventListener('click', function(e) {
    if (e.target.classList.contains('deleteBtn')) {
        e.target.parentElement.remove();
    }
});

