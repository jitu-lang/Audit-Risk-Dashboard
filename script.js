window.addEventListener("DOMContentLoaded", function () {

  let chart;
  
  // 🚀 DASHBOARD ENGINE
  function updateDashboard(data) {
  
    let sales = 0;
    let expenses = 0;
    let high = 0;
  
    data.forEach(d => {
      sales += d.sales;
      expenses += d.expenses;
      if (d.sales > 100000) high++;
    });
  
    document.getElementById("sales").innerText = sales;
    document.getElementById("expenses").innerText = expenses;
    document.getElementById("highValue").innerText = high;
  
    const alerts = document.getElementById("alerts");
    alerts.innerHTML = "";
  
    data.forEach(d => {
      if (d.expenses > d.sales) {
        const li = document.createElement("li");
        li.innerText = `${d.month}: Expenses exceed sales 🚨`;
        alerts.appendChild(li);
      }
    });
  
    const ctx = document.getElementById("myChart");
  
    if (chart) chart.destroy();
  
    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: data.map(d => d.month),
        datasets: [
          {
            label: "Sales",
            data: data.map(d => d.sales)
          },
          {
            label: "Expenses",
            data: data.map(d => d.expenses)
          }
        ]
      }
    });
  }
  
  // 🚀 CSV UPLOAD HANDLER
  document.getElementById("fileInput").addEventListener("change", function (e) {
  
    const file = e.target.files[0];
    const reader = new FileReader();
  
    reader.onload = function (event) {
  
      const text = event.target.result.trim();
      const rows = text.split("\n").slice(1);
  
      const data = rows
        .filter(r => r.trim() !== "")
        .map(row => {
          const cols = row.split(",");
  
          return {
            month: (cols[0] || "").trim(),
            sales: parseFloat((cols[1] || 0).trim()) || 0,
            expenses: parseFloat((cols[2] || 0).trim()) || 0
          };
        });
  
      updateDashboard(data);
    };
  
    reader.readAsText(file);
  });
  
  });
  