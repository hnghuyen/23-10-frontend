<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <h2 class="mb-4 fw-bold title-text">DANH SÁCH THÔNG TIN TƯ VẤN</h2>

        <!-- Thanh tìm kiếm -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <input
            type="text"
            v-model="searchTerm"
            class="form-control form-control-sm w-25 search-box"
            placeholder="🔍 Tìm kiếm..."
          />
        </div>

        <div class="card shadow-sm">
          <div class="card-body p-0">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-header-custom">
                <tr>
                  <th>STT</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Số điện thoại</th>
                  <th>Trình độ</th>
                  <th>Trường THPT</th>
                  <th>Tỉnh</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="(info, index) in paginatedInfos" :key="info._id">
                  <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                  <td class="fw-semibold text-primary">{{ info.HoTen }}</td>
                  <td>{{ info.Email }}</td>
                  <td>{{ info.SoDienThoai }}</td>
                  <td>{{ info.TrinhDo }}</td>
                  <td>{{ info.TruongTHPT?.T_tenTruong }}</td>
                  <td>{{ extractProvince(info.TruongTHPT?.T_diaChi) }}</td>
                </tr>

                <tr v-if="filteredInfos.length === 0">
                  <td colspan="7" class="text-center py-3 text-muted">
                    Không có dữ liệu
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- PHÂN TRANG -->
        <div class="pagination-container mt-3">
          <button
            class="btn btn-outline-primary btn-sm me-2"
            :disabled="currentPage === 1"
            @click="currentPage--"
          >
            Trước
          </button>

          <span>Trang {{ currentPage }} / {{ totalPages }}</span>

          <button
            class="btn btn-outline-primary btn-sm ms-2"
            :disabled="currentPage === totalPages"
            @click="currentPage++"
          >
            Sau
          </button>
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
import { admissionService } from "../services/admission/admission.service";

export default {
  name: "ListInfo",
  components: { Sidebar, Header, Footer },
  data() {
    return {
      infos: [],
      searchTerm: "",
      currentPage: 1,
      itemsPerPage: 10,
    };
  },

  async mounted() {
    try {
      const response = await admissionService.getAllInfoAdmissions();
      this.infos = Array.isArray(response) ? response : response.data || [];
    } catch (error) {
      console.error("❌ Lỗi khi lấy danh sách thông tin tư vấn:", error);
      alert("Không thể tải danh sách thông tin tư vấn!");
    }
  },

  computed: {
    filteredInfos() {
      if (!this.searchTerm.trim()) return this.infos;
      const term = this.searchTerm.toLowerCase();
      return this.infos.filter((i) =>
        [
          i.HoTen,
          i.Email,
          i.SoDienThoai,
          i.TrinhDo,
          i.TruongTHPT?.T_tenTruong,
          i.TruongTHPT?.T_diaChi,
        ]
          .filter(Boolean)
          .some((val) => val.toLowerCase().includes(term))
      );
    },
    totalPages() {
      return Math.ceil(this.filteredInfos.length / this.itemsPerPage) || 1;
    },
    paginatedInfos() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredInfos.slice(start, end);
    },
  },

  watch: {
    searchTerm() {
      this.currentPage = 1; // reset về trang đầu khi tìm kiếm
    },
  },

  methods: {
    extractProvince(address) {
      if (!address) return "";
      // Lấy phần sau "TP." hoặc "Tỉnh"
      const match = address.match(/TP\.?\s*(.+)|Tỉnh\s*(.+)/i);
      return match ? (match[1] || match[2] || "").trim() : address;
    },
  },
};
</script>
<style>
.table thead th {
  font-weight: 600;
}

.table tbody tr:hover {
  background-color: #f1f9ff;
}

.badge {
  font-size: 0.8rem;
}

.search-box {
  font-size: 1.2rem;
  padding: 10px;
}

.table-header-custom th {
  background-color: #0073e7 !important;
  color: #fff !important;
  font-weight: 700 !important;
}

.status-badge {
  font-size: 1rem; /* chữ to hơn */
  padding: 0.6em 1em; /* khoảng cách trong */
}

.btn-lg {
  font-size: 1.2rem; /* chữ to hơn nút mặc định */
  border-radius: 4px; /* bo góc mềm */
}

.pagination-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.pagination-info {
  min-width: 150px;
  text-align: center;
}

.pagination-container button {
  min-width: 110px;
  font-size: 15px;
  border-radius: 8px;
  transition: 0.3s;
}

.pagination-container button:hover:not(:disabled) {
  transform: scale(1.05);
}
</style>
