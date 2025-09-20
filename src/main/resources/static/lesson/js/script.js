let message = 'Hello world';

window.onload = function anotherChangeText() {
    document.getElementById('newButton').textContent='Another text :)';
    console.log('onload');
};

function changeBackgroundColor() {
    document.body.style.backgroundColor = 'lightblue';
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
    console.log('toggleDarkMode()')
}

function changeHeading() {
    let heading = document.getElementById('mainTitle');
    heading.textContent = 'Текст был успешно изменен!';
}

