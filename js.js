
let count = 0;

function fblink() {
  let heading = document.getElementById("heading10");

  if (count === 0) {
    heading.innerHTML = "Web Developer";
  } 
  else if (count === 1) {
    heading.innerHTML = "Designer";
  } 
  else if (count === 2) {
    heading.innerHTML = "Learner";
  }

  count++;

  if (count > 2) {
    count = 0;
  }
  setTimeout(fblink, 2000);
}
fblink();


