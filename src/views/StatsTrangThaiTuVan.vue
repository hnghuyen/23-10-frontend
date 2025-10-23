<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold" style="color: #000066;">THỐNG KÊ THEO TRẠNG THÁI TƯ VẤN</h2>
          <button class="btn btn-danger fw-semibold">
            <i class="bi bi-file-earmark-pdf me-1"></i> Xuất báo cáo PDF
          </button>
        </div>

         <PieChart
          title="Biểu đồ trạng thái tư vấn"
          :labels="['Đã tư vấn', 'Chưa tư vấn', 'Liên hệ không thành công']"
          :dataset-data="[45, 20, 35]"
          :colors="['#4CAF50', '#FF5722', '#FFC107']"
          type="doughnut"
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
import PieChart from "@/components/PieChart.vue";

export default {
  name: "StatsTrangThaiTuVan",
  components: { Header, Sidebar, Footer, PieChart },
};
</script>
