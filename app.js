// Task 1: Change Text

const heading = document.getElementById("heading");

document.getElementById("changeTextBtn").addEventListener("click", function () {
  heading.textContent = "Hello JavaScript";
});

// Task 2: Change Paragraph

const paragraph = document.getElementById("paragraph");

document
  .getElementById("changeParagraphBtn")
  .addEventListener("click", function () {
    paragraph.textContent = "I love JavaScript.";
  });

// Task 3: Show & Hide

const showHideText = document.getElementById("showHideText");

document.getElementById("showBtn").addEventListener("click", function () {
  showHideText.style.display = "block";
});

document.getElementById("hideBtn").addEventListener("click", function () {
  showHideText.style.display = "none";
});

// Task 4: Change Background Color

document.getElementById("colorBtn").addEventListener("click", function () {
  const randomColor =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");

  document.getElementById("colorBox").style.backgroundColor = randomColor;
});

// Task 5: Increase Number

let increaseNumber = 0;

document.getElementById("increaseBtn").addEventListener("click", function () {
  increaseNumber++;

  document.getElementById("increaseNumber").textContent = increaseNumber;
});

// Task 6: Decrease Number

let decreaseNumber = 10;

document.getElementById("decreaseBtn").addEventListener("click", function () {
  decreaseNumber--;

  document.getElementById("decreaseNumber").textContent = decreaseNumber;
});

// Task 7: Counter

let counterValue = 0;

const counter = document.getElementById("counter");

document
  .getElementById("counterIncrease")
  .addEventListener("click", function () {
    counterValue++;

    counter.textContent = counterValue;
  });

document
  .getElementById("counterDecrease")
  .addEventListener("click", function () {
    counterValue--;

    counter.textContent = counterValue;
  });

document.getElementById("counterReset").addEventListener("click", function () {
  counterValue = 0;

  counter.textContent = counterValue;
});

// Task 8: Input Value Show

document.getElementById("nameBtn").addEventListener("click", function () {
  const name = document.getElementById("nameInput").value;

  document.getElementById("nameOutput").textContent = "Hello " + name;
});

// Task 9: Change Image

document.getElementById("imageBtn").addEventListener("click", function () {
  document.getElementById("myImage").src =
    "https://scontent.fdac90-1.fna.fbcdn.net/v/t39.30808-6/462460872_935054591992111_1641437628902012467_n.jpg?stp=dst-jpg_tt6&cstp=mx752x752&ctp=s752x752&_nc_cat=1&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=u4GUZueH3-kQ7kNvwHDAIFl&_nc_oc=AdrC2EoOGZXjfTnosFW9uQjbTgNyE2AksV3UWI4YoEuOR862RywgAcWnb1YHV35rd2s&_nc_zt=23&_nc_ht=scontent.fdac90-1.fna&_nc_gid=_eU7aPSFV7i0H4FKUn4-ow&_nc_ss=7b289&oh=00_AQEDRvyJsQ4NESaxbazEaT8NBIVdnxKAXczLYh-vD2CBwA&oe=6A93427D";
});

// Task 10: Change Text Color

document.getElementById("textColorBtn").addEventListener("click", function () {
  document.getElementById("colorText").style.color = "blue";
});

// Task 11: Simple Login Check

document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    const loginMessage = document.getElementById("loginMessage");

    if (username === "admin" && password === "1234") {
      loginMessage.textContent = "Login Successful";
    } else {
      loginMessage.textContent = "Invalid Username or Password";
    }
  });

// Task 12: Age Check

document.getElementById("ageBtn").addEventListener("click", function () {
  const age = Number(document.getElementById("ageInput").value);

  const ageMessage = document.getElementById("ageMessage");

  if (age >= 18) {
    ageMessage.textContent = "You can vote.";
  } else {
    ageMessage.textContent = "You cannot vote.";
  }
});

// Task 13: Add Two Numbers

document.getElementById("addBtn").addEventListener("click", function () {
  const number1 = Number(document.getElementById("number1").value);

  const number2 = Number(document.getElementById("number2").value);

  const result = number1 + number2;

  document.getElementById("addResult").textContent = "Result = " + result;
});

// Task 14: Even or Odd

document.getElementById("evenOddBtn").addEventListener("click", function () {
  const number = Number(document.getElementById("evenOddInput").value);

  const result = document.getElementById("evenOddResult");

  if (number % 2 === 0) {
    result.textContent = number + " is Even";
  } else {
    result.textContent = number + " is Odd";
  }
});

// Task 15: Simple To-Do List

document.getElementById("addTodoBtn").addEventListener("click", function () {
  const input = document.getElementById("todoInput");

  const task = input.value;

  if (task !== "") {
    const listItem = document.createElement("li");

    listItem.textContent = task;

    document.getElementById("todoList").appendChild(listItem);

    input.value = "";
  }
});
