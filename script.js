const diceCountSelect = document.getElementById("dice-count");
const dieSidesSelect = document.getElementById("die-sides");
const simCountSelect = document.getElementById("sim-count");
const rollBtn = document.getElementById("roll-btn");  
const statTotal = document.getElementById("stat-total");
const statMean = document.getElementById("stat-mean");
const chartContainer = document.getElementById("chart");
function runSimulation() {
  const numDice = parseInt(diceCountSelect.value, 10);
  const numSides = parseInt(dieSidesSelect.value, 10);
  const numSims = parseInt(simCountSelect.value, 10);  
  const minSum = numDice;
  const maxSum = numDice * numSides;
  const counts = {};
  for (let i = minSum; i <= maxSum; i++) {
    counts[i] = 0;
  }
  let totalSum = 0;  
  for (let s = 0; s < numSims; s++) {
    let currentRollSum = 0;
    for (let d = 0; d < numDice; d++) {
      currentRollSum += Math.floor(Math.random() * numSides) + 1;
    }
    counts[currentRollSum]++;
    totalSum += currentRollSum;  
  }
  const mean = totalSum / numSims;
  statTotal.textContent = numSims;
  statMean.textContent = mean.toFixed(2);
  renderChart(counts, minSum, maxSum, numSims);
}
function renderChart(counts, minSum, maxSum, numSims) {  
  chartContainer.innerHTML = "";
  let maxCount = 0;
  for (let i = minSum; i <= maxSum; i++) {
    if (counts[i] > maxCount) {
      maxCount = counts[i];
    }
  }  
  for (let i = minSum; i <= maxSum; i++) {
    const count = counts[i];
    const percentage = numSims > 0 ? (count / numSims) * 100 : 0;
    const relativeWidth = maxCount > 0 ? (count / maxCount) * 100 : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    const label = document.createElement("span");  
    label.className = "bar-label mono";
    label.textContent = i;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = relativeWidth + "%";  
    track.appendChild(fill);
    const value = document.createElement("span");
    value.className = "bar-value mono";
    value.textContent = percentage.toFixed(1) + "%";
    row.appendChild(label);
    row.appendChild(track);
    row.appendChild(value);  
    chartContainer.appendChild(row);
  }
}
rollBtn.addEventListener("click", runSimulation);
document.addEventListener("DOMContentLoaded", runSimulation);


