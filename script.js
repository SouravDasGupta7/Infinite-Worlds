Array.from(document.getElementsByTagName('input')).forEach((e, i) => {
    e.addEventListener('keyup', () => {
        let caretIcon = document.querySelector('.fa-solid.fa-caret-down');
        if (e.value.length > 0) {
            caretIcon.style.transform = "rotate(180deg)";
        } else {
            caretIcon.style.transform = "rotate(0deg)";
        }
    });
});

let menu_btn = document.querySelector('.fa-ellipsis'); // Added dot for class selector
let menu_bx = document.getElementById('menu_bx');

menu_btn.addEventListener('click', () => {
    menu_bx.classList.toggle('ul_active');
});
