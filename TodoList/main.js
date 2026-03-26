let input = document.getElementById("todo-input");
let btn = document.getElementById("Add-btn");
let list = document.getElementById("todo-list");

// const saveInlocalStorage = localStorage.setItem(JSON.stringify())

btn.addEventListener("click", function () {
  if (input.value == "") {
    alert("enter the input ");
  } else {
    const li = document.createElement("li");
    li.textContent = input.value;

    const delBtn = document.createElement("button");
    const img = document.createElement("img");
    img.src = "delete.png";
    img.style.width = "40px";

    delBtn.appendChild(img);

    li.appendChild(delBtn);

    delBtn.addEventListener("click", function () {
      li.remove();
    });

    list.appendChild(li);
    input.value = "";
  }
});
