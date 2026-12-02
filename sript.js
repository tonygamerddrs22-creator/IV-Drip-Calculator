function calculateDrip() {
  const volume = parseFloat(document.getElementById('volume').value);
  const hours = parseFloat(document.getElementById('hours').value);
  const dropFactor = parseFloat(document.getElementById('dropFactor').value);
  const resultBox = document.getElementById('resultBox');
  const warningText = document.getElementById('warningText');

  if (!volume || !hours || volume <= 0 || hours <= 0) {
    alert("Please enter valid positive numbers for volume and time.");
    return;
  }

  const minutes = hours * 60;
  const gttPerMin = Math.round((volume * dropFactor) / minutes);
  const mlPerHr = (volume / hours).toFixed(1);

  document.getElementById('gttResult').innerText = `${gttPerMin} gtt/min`;
  document.getElementById('mlResult').innerText = `Pump Rate: ${mlPerHr} mL/hr`;

  if (mlPerHr > 250) {
    warningText.innerText = "⚠️ High infusion rate (>250 mL/hr). Verify fluid overload risk & order.";
  } else {
    warningText.innerText = "";
  }

  resultBox.classList.remove('hidden');
}
