<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <h2 class="mb-4 fw-bold">TRANG CHỦ</h2>

        <div class="row g-4 mb-4">
          <div class="col-md-4">
            <div class="card text-center shadow-sm bg-primary text-white">
              <div class="card-body">
                <i class="bi bi-database display-4 mb-3"></i>
                <h5 class="card-title">Dữ liệu</h5>
                <h2>10</h2>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card text-center shadow-sm bg-success text-white">
              <div class="card-body">
                <i class="bi bi-people-fill display-4 mb-3"></i>
                <h5 class="card-title">Người dùng</h5>
                <h2>5</h2>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card text-center shadow-sm bg-warning text-dark">
              <div class="card-body">
                <i class="bi bi-building display-4 mb-3"></i>
                <h5 class="card-title">Trường</h5>
                <h2>3</h2>
              </div>
            </div>
          </div>
        </div>

        <!-- Ghi chú + cuộc gọi nhỡ -->
        <div class="card shadow-sm">
          <div class="card-header bg-light fw-bold">
            Danh sách cuộc gọi nhỡ
          </div>
          <div class="card-body">

            <!-- Danh sách -->
            <div
              v-for="(call, index) in calls"
              :key="index"
              class="missed-call-item d-flex align-items-start mb-3 border-bottom pb-2"
            >
              <i class="bi bi-person-fill fs-3 me-2"></i>
              <div class="flex-grow-1">
                <div class="text-muted small">{{ call.time }}</div>
                <div class="call-box px-2 py-1 rounded">
                  {{ call.phone }} ({{ call.name }})
                </div>
                <div class="small mt-1 d-flex align-items-center gap-2">
                    <span class="text-primary fw-semibold">{{ call.user }}</span>

                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  </div>
</template>


<script>
import Sidebar from "@/components/Sidebar.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";

export default {
  name: "Home",
  data() {
    return {
      calls: [
        {
          time: "04-04-2023 7:25 pm",
          phone: "0907443502",
          name: "Trần Thị Kim Tiền",
        },
        {
          time: "15-02-2023 7:59 pm",
          phone: "0907893826",
          name: "Nguyễn Thị Phúc Hậu",
        },
        {
          time: "15-02-2023 7:59 pm",
          phone: "0914593911",
          name: "Huỳnh Việt Bắc",
        },
      ],
    };
  },
  components: {
    Sidebar,
    Header,
    Footer,
  },
};
</script>

<style scoped>
.card {
  border-radius: 12px;
}
</style>



