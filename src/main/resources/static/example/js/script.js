const USER_NAME = 'Иванов Максим';

let message = 'Привет, мир!';

alert( message );

// comment

document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('myButton');

    button.addEventListener('click', function() {
      alert('Button clicked!');
    });

    // comment

    function handleMouseOver() {
      console.log('Mouse is over the element!');
    }

    const element = document.getElementById('myElement');
    element.addEventListener('mouseover', handleMouseOver());

    function remove() {
        element.removeEventListener('mouseover', handleMouseOver);
    }
});

// comment

function changeHeading() {
    let heading = document.getElementById('mainTitle');
    heading.textContent = 'Текст был успешно изменен!';
}

function changeBackgroundColor() {
    document.body.style.backgroundColor = 'lightblue';
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
    console.log('toggleDarkMode()')
}

// comment