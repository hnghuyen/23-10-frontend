<template>
  <div class="card shadow-sm p-4">
    <!-- <h5 class="mb-3 fw-bold text-primary">{{ title }}</h5> -->
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

export default {
  name: "BaseChart",
  props: {
    title: { type: String, default: "Biểu đồ thống kê" },
    labels: { type: Array, required: true },
    datasetLabel: { type: String, required: true },
    datasetData: { type: Array, required: true },
    color: { type: String, default: "rgba(54, 162, 235, 0.6)" },
    type: { type: String, default: "bar" }, // cho phép chọn dạng chart
  },
  data() {
    return { chart: null };
  },
  mounted() {
    this.chart = new Chart(this.$refs.canvas, {
      type: this.type,
      data: {
        labels: this.labels,
        datasets: [
          {
            label: this.datasetLabel,
            data: this.datasetData,
            backgroundColor: this.color,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true },
          title: { display: true, text: this.title },
        },
      },
    });
  },
  beforeUnmount() {
    if (this.chart) this.chart.destroy();
  },
};
</script>
