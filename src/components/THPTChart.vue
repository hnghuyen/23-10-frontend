<template>
  <div class="chart-container">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
import { onMounted, ref } from "vue";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

export default {
  name: "SchoolStatsChart",
  props: {
    title: { type: String, default: "Biểu đồ thống kê" },
    labels: { type: Array, required: true },
    successData: { type: Array, required: true },
    pendingData: { type: Array, required: true },
  },
  setup(props) {
    const canvas = ref(null);

    onMounted(() => {
      new Chart(canvas.value, {
        type: "bar",
        data: {
          labels: props.labels,
          datasets: [
            {
              label: "Đã tư vấn thành công",
              data: props.successData,
              backgroundColor: "rgba(75, 192, 192, 0.7)",
            },
            {
              label: "Chưa tư vấn",
              data: props.pendingData,
              backgroundColor: "rgba(255, 99, 132, 0.7)",
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false, 
          scales: {
            x: { stacked: false },
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: "Số lượng học sinh",
              },
            },
          },
          plugins: {
            legend: { position: "bottom" },
            title: { display: true, text: props.title },
          },
        },
      });
    });

    return { canvas };
  },
};
</script>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
  height: 400px; 
}
</style>
