const BASE_URL = "http://127.0.0.1:8000";

// Toggle hamburger menu
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
  document.getElementById("hamburger").classList.toggle("active");
}

// Server check
async function checkServer() {
  try {
    const res = await fetch(`${BASE_URL}/ping`);
    const data = await res.json();
    document.getElementById("serverStatus").innerText = "✅ " + data.message;
  } catch {
    document.getElementById("serverStatus").innerText = "❌ Server not reachable!";
  }
}

// Train model
async function trainModel() {
  const file = document.getElementById("trainFile").files[0];
  const motorId = document.getElementById("trainMotorId").value || "motor_default";
  if (!file) return alert("Please select a ZIP file first!");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("motor_id", motorId);

  const res = await fetch(`${BASE_URL}/train_model/`, { method: "POST", body: formData });
  const data = await res.json();
  document.getElementById("trainResult").innerText = "📊 " + JSON.stringify(data, null, 2);
}

// Test signal
async function testSignal() {
  const file = document.getElementById("testFile").files[0];
  const motorId = document.getElementById("testMotorId").value || "motor_default";
  if (!file) return alert("Please select a .mat file first!");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("motor_id", motorId);

  const res = await fetch(`${BASE_URL}/test_signal/`, { method: "POST", body: formData });
  const data = await res.json();

  let label = data.predicted_label === "Healthy"
    ? `✅ Healthy (Fault Degree: ${data.fault_degree.toFixed(2)}%)`
    : `❌ Faulty (Fault Degree: ${data.fault_degree.toFixed(2)}%)`;

  document.getElementById("result").innerText = label;
}
