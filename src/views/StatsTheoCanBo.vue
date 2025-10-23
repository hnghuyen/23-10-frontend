<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold" style="color: #000066;">THỐNG KÊ THEO CÁN BỘ TUYỂN SINH</h2>
          <button class="btn btn-danger fw-semibold">
            <i class="bi bi-file-earmark-pdf me-1"></i> Xuất báo cáo PDF
          </button>
        </div>

        <div class="col-12 mb-4">
          <THPTChart
            title="Biểu đồ thống kê theo cán bộ tuyển sinh"
            :labels="['Cán bộ 1', 'Cán bộ 2', 'Cán bộ 3']"
            :successData="[10, 7, 26]"
            :pendingData="[1, 10, 5]"
          />
        </div>

        <div class="col-12 mb-4">
          <PieChart
            title="Tỷ lệ % số HS được tư vấn"
            :labels="['Cán bộ A', 'Cán bộ B', 'Cán bộ C']"
            :dataset-data="[30, 45, 20]"
            :colors="['#36A2EB', '#FFCE56', '#FF6384']"
          />
        </div>

      </div>

      <Footer />
    </div>
  </div>
</template>

<script>
import Header from "../components/Header.vue";
import Sidebar from "../components/Sidebar.vue";
import Footer from "../components/Footer.vue";
import THPTChart from "@/components/THPTChart.vue";
import PieChart from "../components/PieChart.vue";

export default {
  name: "StatsTheoCanBo",
  components: { Header, Sidebar, Footer, THPTChart, PieChart },
};
</script>
