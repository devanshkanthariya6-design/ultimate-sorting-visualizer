let arr = [];
let speed = 30;
let size = 50;
let comparisons = 0;
let swaps = 0;

function generateArray() {
  arr = [];
  const container = document.getElementById("array");
  container.innerHTML = "";

 for (let i = 0; i < size; i++) {
    let value = Math.floor(Math.random() * 300);
    arr.push(value);

    let bar = document.createElement("div");
    bar.style.height = value + "px";
    bar.classList.add("bar");

    container.appendChild(bar);
  }
}
//startalgo helper function
function startAlgo(name, time, space) {
  comparisons = 0;
  swaps = 0;

  setInfo(name, time, space);
  updateCounters();

  disableControls(true);
}
//update function
function updateCounters() {
  document.getElementById("comparisons").innerText =
    "Comparisons: " + comparisons;

  document.getElementById("swaps").innerText =
    "Swaps: " + swaps;
}
// delay function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

//complexity
function setInfo(name, time, space) {
  const info = document.getElementById("info");

  info.style.display = "block";  // show when sorting starts
  document.getElementById("algoName").innerText = name;
  document.getElementById("time").innerText = "Time: " + time;
  document.getElementById("space").innerText = "Space: " + space;
}
// BUBBLE SORT
async function bubbleSort() {
  startAlgo("Bubble Sort", "O(n²)", "O(1)");

  let bars = document.getElementsByClassName("bar");

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {

      comparisons++;
      if (comparisons % 5 === 0) updateCounters();

      bars[j].style.backgroundColor = "red";
      bars[j + 1].style.backgroundColor = "red";

      await sleep(speed);

      if (arr[j] > arr[j + 1]) {
        swaps++;

        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        bars[j].style.height = arr[j] + "px";
        bars[j + 1].style.height = arr[j + 1] + "px";

        updateCounters();
      }

      bars[j].style.backgroundColor = "blue";
      bars[j + 1].style.backgroundColor = "blue";
    }

    bars[arr.length - i - 1].style.backgroundColor = "green";
  }

  updateCounters();
  disableControls(false);
}

//SELECTION SORT
async function selectionSort() {
  startAlgo("Selection Sort", "O(n²)", "O(1)");

  let bars = document.getElementsByClassName("bar");

  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {

      comparisons++;
      if (comparisons % 5 === 0) updateCounters();

      bars[j].style.backgroundColor = "red";
      await sleep(speed);

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }

      bars[j].style.backgroundColor = "blue";
    }

    if (minIndex !== i) {
      swaps++;

      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];

      bars[i].style.height = arr[i] + "px";
      bars[minIndex].style.height = arr[minIndex] + "px";

      updateCounters();
    }

    bars[i].style.backgroundColor = "green";
  }

  updateCounters();
  disableControls(false);
}


//INSERTION SORT
async function insertionSort() {
  startAlgo("Insertion Sort", "O(n²)", "O(1)");

  let bars = document.getElementsByClassName("bar");

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {

      comparisons++;
      if (comparisons % 5 === 0) updateCounters();

      bars[j].style.backgroundColor = "red";

      arr[j + 1] = arr[j];
      bars[j + 1].style.height = arr[j] + "px";

      swaps++;
      updateCounters();

      await sleep(speed);

      bars[j].style.backgroundColor = "blue";
      j--;
    }

    arr[j + 1] = key;
    bars[j + 1].style.height = key + "px";

    for (let k = 0; k <= i; k++) {
      bars[k].style.backgroundColor = "green";
    }
  }

  updateCounters();
  disableControls(false);
}

//connect sliders
const sizeSlider = document.getElementById("sizeSlider");
const speedSlider = document.getElementById("speedSlider");

sizeSlider.addEventListener("input", function () {
  size = sizeSlider.value;
  generateArray();
});

speedSlider.addEventListener("input", function () {
  speed = Math.floor(200 / speedSlider.value);
});
//Disable Buttons During Sorting
function disableControls(state) {
  const buttons = document.querySelectorAll("button");
  const sliders = document.querySelectorAll("input");

  buttons.forEach(btn => btn.disabled = state);
  sliders.forEach(slider => slider.disabled = state);
}

//starter function for merge sort 
async function mergeSortStart() {
  startAlgo("Merge Sort", "O(n log n)", "O(n)");
  await mergeSort(0, arr.length - 1);
  updateCounters();
  disableControls(false);
}
//merge sort function recursive
async function mergeSort(l, r) {
  if (l >= r) return;

  let mid = Math.floor((l + r) / 2);

  await mergeSort(l, mid);
  await mergeSort(mid + 1, r);

  await merge(l, mid, r);
}
//merge function
async function merge(l, mid, r) {
  let bars = document.getElementsByClassName("bar");

  let left = arr.slice(l, mid + 1);
  let right = arr.slice(mid + 1, r + 1);

  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {

    comparisons++;
    if (comparisons % 5 === 0) updateCounters();

    bars[k].style.backgroundColor = "red";
    await sleep(speed);

    if (left[i] <= right[j]) {
      arr[k] = left[i];
      bars[k].style.height = left[i] + "px";
      i++;
    } else {
      arr[k] = right[j];
      bars[k].style.height = right[j] + "px";
      j++;
    }

    swaps++;
    if (swaps % 5 === 0) updateCounters();

    bars[k].style.backgroundColor = "blue";
    k++;
  }

  while (i < left.length) {
    arr[k] = left[i];
    bars[k].style.height = left[i] + "px";

    swaps++;
    updateCounters();

    i++; k++;
  }

  while (j < right.length) {
    arr[k] = right[j];
    bars[k].style.height = right[j] + "px";

    swaps++;
    updateCounters();

    j++; k++;
  }

  for (let x = l; x <= r; x++) {
    bars[x].style.backgroundColor = "green";
  }
}

//quick sort starter function 
async function quickSortStart() {
  startAlgo("Quick Sort", "O(n log n) avg / O(n²) worst", "O(log n)");
  await quickSort(0, arr.length - 1);
  updateCounters();
  disableControls(false);
}

//quick sort recursive
async function quickSort(low, high) {
  if (low < high) {
    let pi = await partition(low, high);

    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
}
//partition function for quick sort
async function partition(low, high) {
  let bars = document.getElementsByClassName("bar");

  let pivot = arr[high];
  bars[high].style.backgroundColor = "orange";

  let i = low - 1;

  for (let j = low; j < high; j++) {

    comparisons++;
    if (comparisons % 5 === 0) updateCounters();

    bars[j].style.backgroundColor = "red";
    await sleep(speed);

    if (arr[j] < pivot) {
      i++;

      swaps++;
      [arr[i], arr[j]] = [arr[j], arr[i]];

      bars[i].style.height = arr[i] + "px";
      bars[j].style.height = arr[j] + "px";

      updateCounters();
    }

    bars[j].style.backgroundColor = "blue";
  }

  swaps++;
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

  bars[i + 1].style.height = arr[i + 1] + "px";
  bars[high].style.height = arr[high] + "px";

  bars[high].style.backgroundColor = "blue";
  bars[i + 1].style.backgroundColor = "green";

  updateCounters();

  return i + 1;
}

generateArray();