<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold" style="color: #000066;">THỐNG KÊ THEO TRƯỜNG THPT</h2>
          <button class="btn btn-danger fw-semibold">
            <i class="bi bi-file-earmark-pdf me-1"></i> Xuất báo cáo PDF
          </button>
        </div>

        <!-- Nội dung -->
        <THPTChart
          title="Biểu đồ thống kê theo trường THPT"
          :labels="['THPT A', 'THPT B', 'THPT C']"
          :successData="[50, 40, 30]"
          :pendingData="[10, 20, 15]"
        />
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

export default {
  name: "StatsTheoTruong",
  components: { Header, Sidebar, Footer, THPTChart },
};
</script>
