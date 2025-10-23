<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
import { onMounted, ref } from "vue";
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Title } from "chart.js";

// Đăng ký các thành phần cần cho biểu đồ line
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Title);

export default {
  name: "LineChart",
  props: {
    title: { type: String, default: "Biểu đồ đường (Line Chart)" },
    labels: { type: Array, required: true },           // ['Tháng 1', 'Tháng 2', 'Tháng 3', ...]
    datasetData: { type: Array, required: true },      // [10, 20, 35, 40, ...]
    color: { type: String, default: "#36A2EB" },       // Màu của đường
    fill: { type: Boolean, default: true },            // Có tô nền dưới đường không
  },
  setup(props) {
    const canvas = ref(null);

    onMounted(() => {
      new Chart(canvas.value, {
        type: "line",
        data: {
          labels: props.labels,
          datasets: [
            {
              label: props.title,
              data: props.datasetData,
              borderColor: props.color,
              backgroundColor: props.fill ? props.color + "33" : "transparent", // ví dụ: #36A2EB33 = có độ mờ
              tension: 0.3,
              pointRadius: 5,
              pointBackgroundColor: props.color,
              fill: props.fill,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
            title: {
              display: true,
              text: props.title,
              font: {
                size: 16,
                weight: "bold",
              },
              padding: {
                top: 10,
                bottom: 20,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: "Số lượng",
              },
              ticks: {
                stepSize: 10,
              },
            },
            x: {
              title: {
                display: true,
                text: "Tháng",
              },
            },
          },
        },
      });
    });

    return { canvas };
  },
};
</script>

<style scoped>
canvas {
  max-width: 700px;
  height: 400px;
  margin: 0 auto;
}
</style>
