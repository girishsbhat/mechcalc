// Unit definitions: each value is the multiplier to convert TO a base unit
const units = {
  pressure: {
    "Pa":    1,
    "kPa":   1000,
    "MPa":   1000000,
    "bar":   100000,
    "PSI":   6894.76,
    "atm":   101325
  },
  force: {
    "N":     1,
    "kN":    1000,
    "lbf":   4.44822,
    "kgf":   9.80665
  },
  torque: {
    "N·m":   1,
    "kN·m":  1000,
    "lbf·ft": 1.35582,
    "lbf·in": 0.112985
  },
  length: {
    "mm":    0.001,
    "cm":    0.01,
    "m":     1,
    "km":    1000,
    "in":    0.0254,
    "ft":    0.3048
  }
};

// Temperature is special — it doesn't convert by multiplication
function convertTemperature(value, from, to) {
  let celsius;
  if (from === "°C") celsius = value;
  else if (from === "°F") celsius = (value - 32) * 5/9;
  else if (from === "K")  celsius = value - 273.15;

  if (to === "°C") return celsius;
  if (to === "°F") return celsius * 9/5 + 32;
  if (to === "K")  return celsius + 273.15;
}

function updateUnits() {
  const category = document.getElementById("category").value;
  const fromSelect = document.getElementById("fromUnit");
  const toSelect   = document.getElementById("toUnit");

  fromSelect.innerHTML = "";
  toSelect.innerHTML   = "";

  let unitList;
  if (category === "temperature") {
    unitList = ["°C", "°F", "K"];
  } else {
    unitList = Object.keys(units[category]);
  }

  unitList.forEach((u, i) => {
    fromSelect.innerHTML += `<option value="${u}">${u}</option>`;
    toSelect.innerHTML   += `<option value="${u}" ${i===1 ? "selected" : ""}>${u}</option>`;
  });

  convert();
}

function convert() {
  const value    = parseFloat(document.getElementById("inputValue").value);
  const category = document.getElementById("category").value;
  const from     = document.getElementById("fromUnit").value;
  const to       = document.getElementById("toUnit").value;
  const resultEl = document.getElementById("result");

  if (isNaN(value)) {
    resultEl.textContent = "Enter a value above to convert";
    return;
  }

  let result;
  if (category === "temperature") {
    result = convertTemperature(value, from, to);
  } else {
    // Convert to base unit, then to target unit
    const inBase = value * units[category][from];
    result       = inBase / units[category][to];
  }

  // Round to 6 significant figures for clean display
  const rounded = parseFloat(result.toPrecision(6));
  resultEl.textContent = `${value} ${from} = ${rounded.toLocaleString()} ${to}`;
}

// Run on page load
updateUnits();