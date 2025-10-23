<template>
  <div class="admin-dashboard d-flex">
    <Sidebar_CBTS />

    <div class="main main-content d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <!-- Tiêu đề -->
        <h2 class="mb-4 fw-bold" style="color: #000066;">TRANG CHỦ</h2>

        <!-- Loading -->
        <div v-if="loading" class="text-center my-5">
          <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Đang tải...</span>
          </div>
          <p class="mt-3">Đang tải dữ liệu...</p>
        </div>

        <!-- 5 khối Liên hệ -->
        <div v-else class="row g-3 mb-4">
          <div class="col-md-2" v-for="n in 5" :key="n">
            <div
                class="card text-white text-center shadow h-100 call-card"
                :class="getCardClass(n)"
                >
              <div class="card-body d-flex flex-column justify-content-between">
                <h5 class="fw-bold">LIÊN HỆ LẦN {{ n }}</h5>
                <div class="display-6">{{ demSoLuong[n] || 0 }}</div>
                <i class="bi bi-telephone-fill fs-1 my-2"></i>
                <router-link
                  :to="{ name: 'CB_ListLienHe', params: { lan: n } }"
                  class="btn btn-light btn-sm mt-auto"
                >
                  Danh sách chi tiết <i class="bi bi-arrow-right-circle"></i>
                </router-link>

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
import axios from "axios";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import Sidebar_CBTS from "../components/Sidebar_CBTS.vue";
import { userState } from "@/assets/js/userState.js";

export default {
  name: "Home",
  components: {
    Sidebar_CBTS,
    Header,
    Footer,
  },
  
  data() {
    return {
      demSoLuong: {},
      loading: false,
    };
  },
  
  methods: {
    getCardClass(n) {
      if (n === 1) return "bg-primary";
      if (n === 2) return "bg-success";
      if (n === 3) return "bg-warning text-dark";
      if (n === 4) return "bg-info";
      return "bg-danger";
    },

    async loadDemSoLuong() {
      try {
        this.loading = true;

        if (!userState._id) {
          console.error("❌ Không tìm thấy thông tin cán bộ");
          return;
        }

        // Gọi API cho từng lần (1-5)
        for (let lan = 1; lan <= 5; lan++) {
          const url = `http://localhost:3000/api/admission/cuoc-goi/lan/${lan}?canBoId=${userState._id}`;
          const res = await axios.get(url);
          
          if (res.data.success) {
            this.demSoLuong[lan] = res.data.data.length;
            console.log(`✅ Lần ${lan}: ${res.data.data.length} học sinh`);
          }
        }
      } catch (err) {
        console.error("❌ Lỗi khi đếm số lượng:", err);
      } finally {
        this.loading = false;
      }
    },
  },

  async mounted() {
    await this.loadDemSoLuong();
  },
};
</script>

<style scoped>
.main-content {
  margin-left: 250px;
  width: calc(100% - 250px);
  max-width: calc(100vw - 250px);
}

.call-card {
  border-radius: 15px;
  transition: transform 0.2s;
}
.call-card:hover {
  transform: translateY(-5px);
}
.call-box {
  background-color: #f1f3f5;
  display: inline-block;
}
</style>