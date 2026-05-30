const ctx1 = document.querySelector("#grafico1");
const ctx2 = document.querySelector("#grafico2");
const ctx3 = document.querySelector("#grafico3");

new Chart(ctx1, {
  type: "bar",
  data: {
    labels: ["Maschili", "Femminili"],
    datasets: [
      {
        label: "",
        data: [75, 25],
        backgroundColor: ["#87CEFA", "#FFD1DC"],
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false,
      },
    },
  },
});

new Chart(ctx2, {
  type: "pie",
  data: {
    labels: ["Dolore al petto", "Altri sintomi"],
    datasets: [
      {
        data: [12.5, 87.5],
        backgroundColor: ["#4169E1", "#7F00FF"],
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
  },
});

new Chart(ctx3, {
  type: "doughnut",
  data: {
    labels: ["Uomini inclusi", "Donne incluse"],
    datasets: [
      {
        data: [80, 20],
        backgroundColor: ["#87CEFA", "#FFD1DC"],
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
  },
});
