<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold" style="color: #000066;">
            THỐNG KÊ SỐ LƯỢNG HỌC VIÊN ĐÃ TƯ VẤN
          </h2>
          <button class="btn btn-danger fw-semibold">
            <i class="bi bi-file-earmark-pdf me-1"></i> Xuất báo cáo PDF
          </button>
        </div>

        <!-- Gọi BaseChart và truyền dữ liệu -->
        <BaseChart
          title="Biểu đồ số học viên đã tư vấn"
          :labels="['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6']"
          dataset-label="Số HS đã tư vấn"
          :dataset-data="[15, 25, 18, 30, 22, 35]"
          color="rgba(54, 162, 235, 0.6)"
          type="bar"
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
import BaseChart from "@/components/BaseChart.vue";

export default {
  name: "StatsHSDaTuVan",
  components: { Header, Sidebar, Footer, BaseChart },
};
</script>
