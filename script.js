function loadCSV() {
  const file = document.getElementById("csvFile").files[0];
  if (!file) {
    document.getElementById("csvStatus").innerHTML = "❌ Please upload a CSV file.";
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const text = e.target.result;
    const lines = text.split("\n");

    let prices = [];
    for (let i = 1; i <= 5; i++) {
      let cols = lines[i].split(",");
      prices.push(parseFloat(cols[4])); // close price
    }

    autoFillFromCSV(prices);
    document.getElementById("csvStatus").innerHTML = "✅ Data loaded successfully!";
  };

  reader.readAsText(file);
}

function autoFillFromCSV(prices) {
  document.getElementById("p1").value = prices[0];
  document.getElementById("p2").value = prices[1];
  document.getElementById("p3").value = prices[2];
  document.getElementById("p4").value = prices[3];
  document.getElementById("p5").value = prices[4];
}

function predictPrice() {
  let p1 = parseFloat(document.getElementById("p1").value);
  let p2 = parseFloat(document.getElementById("p2").value);
  let p3 = parseFloat(document.getElementById("p3").value);
  let p4 = parseFloat(document.getElementById("p4").value);
  let p5 = parseFloat(document.getElementById("p5").value);

  if (isNaN(p1) || isNaN(p2) || isNaN(p3) || isNaN(p4) || isNaN(p5)) {
    document.getElementById("result").innerHTML = "❌ Please enter all values.";
    return;
  }

  let avg = (p1 + p2 + p3 + p4 + p5) / 5;
  let predicted = avg * 1.02; // simple 2% growth model

  document.getElementById("result").innerHTML =
    "📊 Predicted Next Price: ₹" + predicted.toFixed(2);
}
