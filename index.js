const inputText = document.querySelector('.inputText');
const btn = document.querySelector('.btn');
const toDoContainer = document.querySelector('.toDoContainer');

btn.addEventListener('click', ()=> {
    if(inputText.value.trim().length === 0) return;
    const item = document.createElement('li');
    item.innerText = inputText.value;
    item.classList.add('item');
    toDoContainer.appendChild(item);
    inputText.value = '';

    item.addEventListener('click', ()=>{
        item.classList.add('itemDone');
    })

    item.addEventListener('dblclick', ()=> {
        toDoContainer.removeChild(item);
    })
})