const draggable_list= document.getElementById("draggable-list"); 
// to select html element using DOM, document = whole webpage, getElementById() = DOM selector
const check= document.getElementById("check"); 
// if we want to call something in chrome, we gonna call window to perform the some action on whole window

const richestPeople=[
  "Elon Musk",
  "Larry Page",
  "Sergey Brin", 
  "Jeff Bezos",
  "Mark Zuckerberg",
  "Larry Ellison",
  "Bernard Arnault",
  "Jensen Huang",
  "Warren Buffett",
  "Amancio Ortega"
];

const listItems=[]
let dragStartIndex;

createList()
function createList(){
    [...richestPeople]
    .map((a)=>({value: a, sort: Math.random()}))
    .sort((a,b)=> a.sort - b.sort)
    .map((a)=> a.value)
    .forEach ((person, index)=>{
        // console.log(person;)

        const listItem= document.createElement("li");
        // listItem.classList.add('wrong')
        listItem.classList.add("over")
        listItem.setAttribute("data-index", index);
        listItem.innerHTML=`<span class="number">${index+1}</span>
        <div class="draggable" draggable="true">
        <p class="person_name">${person}</p>
        <i class="fa-solid fa-grip-lines"></i>
        </div>
        `;
        listItems.push(listItem);
        draggable_list.appendChild(listItem)
    })//[...]-spread operator: use for photo-copy
    addEventListener();  
    // "this" keyword is used when we want to call a function in the same function we define, so it be ignore for a bit and then after rading the whole function copiler will compile this

}

function dragStart(){
    // console.log("Event", "dragstart");
    dragStartIndex= +this.closest("li").getAttribute("data-index");
    // console.log(typeof(dragStartIndex));
}

function dragEnter(){
    // console.log("Event", "dragenter");
    this.classList.add("over");
}
function dragOver(e){
    // console.log("Event", "dragover");
    e.preventDefault();
}
function dragLeave(){
    // console.log("Event", "dragleave");
    this.classList.remove("over");

}
function dragDrop(){
    // console.log("Event", "drop");
    const dragEndIndex= this.getAttribute("data-index");
    swapItems(dragStartIndex,dragEndIndex);
    this.classList.remove("over");
}

function swapItems(fromIndex, toIndex){
    const itemOne= listItems[fromIndex].querySelector(".draggable");
    const itemTwo= listItems[toIndex].querySelector(".draggable");

    listItems[fromIndex].appendChild(itemTwo);
    listItems[toIndex].appendChild(itemOne);

}


function checkOrder(){
    listItems.forEach((listItem, index)=>{
        const personName= listItem.querySelector('.draggable').innerText.trim()

        if(personName!==richestPeople[index]){
            listItem.classList.add('wrong')
        }
        else{
            listItem.classList.remove('wrong')
            listItem.classList.add('right')
        }
    })
}
function addEventListener(){
    const draggables= document.querySelectorAll(".draggable");
    const dragListItems = document.querySelectorAll(".draggable-list li");

    draggables.forEach(draggable=>{
        draggable.addEventListener("dragstart", dragStart);
    });
    dragListItems.forEach(item=>{
        item.addEventListener("dragover", dragOver);
        item.addEventListener("drop", dragDrop);
        item.addEventListener("dragenter", dragEnter);
        item.addEventListener("dragleave", dragLeave);

    });
}
check.addEventListener('click', checkOrder)














// .map() is an array method that Change each element of array into something new based on the logic you write and returns a new array with the modified values, .map method when we wanna do something on list
// Arrow functions: in which we dont even write name or dont even write function definition, we just use it and delete it without assigning and declaring, like just use it ad delete it
// Advance Array Methods


// DOM = Document Object Model
// It’s a structured representation of a web page, where every part of the page is a node (element) that can be accessed and manipulated using JavaScript.
// HTML is just static content.You cannot change text, styles, or elements after the page loads. With DOM + JavaScript, you can


// .forEach() is an array method that: Loops through each element of an array and executes a function on it.
// array.forEach((element, index, array) => {} code to execute for each element


