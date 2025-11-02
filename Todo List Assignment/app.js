var ul = document.getElementById('ul');
var todoInput = document.getElementById('todoInput');

function addItem() {
    var inpVal = todoInput.value;
    if (!inpVal) return;

    var li = document.createElement('li');
    var liText = document.createTextNode(inpVal);

    var buttonel = document.createElement("button");
    var btcontent = document.createTextNode("Delete Item");

    var editBtn = document.createElement('button');
    var editBtnText = document.createTextNode('Edit Item');

    buttonel.appendChild(btcontent);
    editBtn.appendChild(editBtnText);

    buttonel.addEventListener("click", function () {
        li.remove();
    });
    editBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(liText);
    li.appendChild(editBtn);
    li.appendChild(buttonel);
    ul.appendChild(li);

    todoInput.value = "";
}