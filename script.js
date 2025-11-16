function calc() {
  let max = 250;

  let count = document.getElementById("inputArea").value;
  let counter = count.length;

  document.getElementById("counter").innerHTML = count.length;

  document.getElementById("counterMax").innerHTML = "/" + max;

  if (count.length > 249) {
    let element = document.getElementById("mainWrapper");
    element.classList.add("limit");
  }

  console.log(count);
  console.log(counter);
  console.log(max);
}
