<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
import { onMounted, ref } from "vue";
import { Chart, PieController, ArcElement, Tooltip, Legend, Title } from "chart.js";

Chart.register(PieController, ArcElement, Tooltip, Legend, Title);

export default {
  name: "PieChart",
  props: {
    title: { type: String, default: "Biểu đồ tròn" },
    labels: { type: Array, required: true },         // ['Đã tư vấn', 'Chưa tư vấn', 'Đang xử lý']
    datasetData: { type: Array, required: true },    // [40, 25, 35]
    colors: { type: Array, default: () => ["#36A2EB", "#FF6384", "#FFCE56"] }, // Màu sắc
    type: { type: String, default: "pie" },          // "pie" hoặc "doughnut"
  },
  setup(props) {
    const canvas = ref(null);

    onMounted(() => {
      new Chart(canvas.value, {
        type: props.type,
        data: {
          labels: props.labels,
          datasets: [
            {
              data: props.datasetData,
              backgroundColor: props.colors,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: "bottom",
            },
            title: {
              display: true,
              text: props.title,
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
  max-width: 500px;
  margin: 0 auto;
}
</style>
