<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main-content d-flex flex-column min-vh-100" style="flex: 1; overflow-x: hidden;">
      <Header />

      <div class="p-4 flex-grow-1">
        <h2 class="mb-4 fw-bold" style="color: #000066;">
          DANH SÁCH HỌC SINH ĐƯỢC PHÂN CÔNG
        </h2>

        <!-- Thanh công cụ -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <input
            v-model="searchQuery"
            type="text"
            class="form-control form-control-sm w-25 search-box"
            placeholder="🔍 Tìm kiếm theo tên, SĐT, email..."
          />
          
          <div class="text-muted">
            Tổng số: <strong>{{ filteredUsers.length }}</strong> học sinh
          </div>
        </div>

        <!-- 🔵 Trạng thái tải dữ liệu -->
        <div v-if="loading" class="text-center my-5">
          <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Đang tải...</span>
          </div>
          <p class="mt-3 text-muted">Đang tải dữ liệu...</p>
        </div>

        <!-- ❌ Hiển thị lỗi -->
        <div v-else-if="error" class="alert alert-danger text-center">
          <i class="bi bi-exclamation-triangle-fill me-2"></i>
          {{ error }}
          <button @click="fetchConsultations" class="btn btn-sm btn-outline-danger ms-3">
            🔄 Thử lại
          </button>
        </div>

        <!-- 📋 Hiển thị dữ liệu -->
        <div v-else>
          <!-- Không có học sinh nào -->
          <div v-if="users.length === 0" class="alert alert-info text-center py-5">
            <i class="bi bi-info-circle" style="font-size: 3rem;"></i>
            <h4 class="mt-3">Chưa có học sinh nào được phân công</h4>
            <p class="text-muted">Bạn chưa được phân công học sinh nào. Vui lòng liên hệ quản trị viên.</p>
          </div>

          <!-- Không tìm thấy kết quả tìm kiếm -->
          <div v-else-if="filteredUsers.length === 0" class="alert alert-warning text-center py-5">
            <i class="bi bi-search" style="font-size: 3rem;"></i>
            <h4 class="mt-3">Không tìm thấy kết quả</h4>
            <p class="text-muted">Không có học sinh nào phù hợp với từ khóa "{{ searchQuery }}"</p>
          </div>

          <!-- Bảng dữ liệu -->
          <div v-else class="card shadow-sm">
            <div class="card-body p-0">
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                  <thead class="table-header-custom">
                    <tr>
                      <th class="text-center" style="width: 50px;">STT</th>
                      <th style="min-width: 150px;">Họ tên</th>
                      <th style="min-width: 200px;">Email</th>
                      <th style="min-width: 130px;">Số điện thoại</th>
                      <th style="min-width: 100px;">Trình độ</th>
                      <th style="min-width: 200px;">Trường THPT</th>
                      <th class="text-center" style="min-width: 150px;">Trạng thái</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr v-for="(user, index) in paginatedUsers" :key="user._id">
                      <td class="text-center text-muted">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                      <td class="fw-semibold text-primary">{{ user.name }}</td>
                      <td class="text-muted">{{ user.email }}</td>
                      <td>{{ user.phone }}</td>
                      <td>{{ user.level }}</td>
                      <td class="text-muted">{{ user.highschool }}</td>

                      <td class="text-center">
                        <span
                          class="badge status-badge"
                          :class="{
                            'bg-success': user.contactStatus === 'da-lien-he',
                            'bg-secondary': user.contactStatus === 'chua-lien-he',
                            'bg-danger': user.contactStatus === 'chua-thanh-cong'
                          }"
                        >
                          <span v-if="user.contactStatus === 'da-lien-he'">
                            ✅ {{ user.ketQua }} (Lần {{ user.contactTimes }})
                          </span>
                          <span v-else-if="user.contactStatus === 'chua-thanh-cong'">
                            ⚠️ {{ user.ketQua }} (Lần {{ user.contactTimes }})
                          </span>
                          <span v-else>
                            Chưa gọi
                          </span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- Phân trang -->
              <div class="card-footer bg-white border-0 pt-3" v-if="totalPages > 1">
                <nav>
                  <ul class="pagination justify-content-center mb-0">
                    <!-- Nút Previous -->
                    <li class="page-item" :class="{ disabled: currentPage === 1 }">
                      <button class="page-link" @click="goToPage(currentPage - 1)">
                        ‹ Trước
                      </button>
                    </li>
                    
                    <!-- Các số trang -->
                    <li 
                      v-for="page in totalPages" 
                      :key="page"
                      class="page-item" 
                      :class="{ active: currentPage === page }"
                    >
                      <button class="page-link" @click="goToPage(page)">
                        {{ page }}
                      </button>
                    </li>
                    
                    <!-- Nút Next -->
                    <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                      <button class="page-link" @click="goToPage(currentPage + 1)">
                        Sau ›
                      </button>
                    </li>
                  </ul>
                </nav>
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
import Sidebar from "@/components/Sidebar_CBTS.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import { userState } from "@/assets/js/userState.js";

export default {
  name: "CB_ListData",
  components: { Sidebar, Header, Footer },
  
  data() {
    return {
      users: [],
      loading: false,
      error: null,
      searchQuery: "",
      currentPage: 1,
      itemsPerPage: 10,
    };
  },

  computed: {
    filteredUsers() {
      if (!this.searchQuery.trim()) return this.users;

      const query = this.removeVietnameseTones(this.searchQuery.toLowerCase().trim());

      return this.users.filter((user) => {
        const name = this.removeVietnameseTones(user.name?.toLowerCase() || "");
        const email = user.email?.toLowerCase() || "";
        const phone = user.phone || "";
        const level = this.removeVietnameseTones(user.level?.toLowerCase() || "");
        const highschool = this.removeVietnameseTones(user.highschool?.toLowerCase() || "");

        return (
          name.includes(query) ||
          email.includes(query) ||
          phone.includes(query) ||
          level.includes(query) ||
          highschool.includes(query)
        );
      });
    },

    paginatedUsers() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredUsers.slice(start, end);
    },
    
    totalPages() {
      return Math.ceil(this.filteredUsers.length / this.itemsPerPage);
    }
  },

  watch: {
    searchQuery() {
      this.currentPage = 1;
    }
  },

  methods: {
    async fetchConsultations() {
      try {
        this.loading = true;
        this.error = null;

        console.log("🔍 ID Cán bộ đăng nhập:", userState._id);

        if (!userState._id) {
          this.error = "Không tìm thấy thông tin cán bộ đăng nhập. Vui lòng đăng nhập lại.";
          return;
        }

        const apiUrl = `http://localhost:3000/api/admission/consultations?canBoId=${userState._id}`;
        console.log("📡 Đang gọi API:", apiUrl);

        const res = await axios.get(apiUrl);
        console.log("📦 Dữ liệu trả về:", res.data);

        if (res.data.success) {
          const rawData = res.data.data;

          if (!rawData || rawData.length === 0) {
            this.users = [];
            return;
          }

          const latestByPhone = {};
          rawData.forEach((item) => {
            const phone = item.SoDienThoai;
            if (
              !latestByPhone[phone] ||
              item.lanGoi > latestByPhone[phone].lanGoi
            ) {
              latestByPhone[phone] = item;
            }
          });

          this.users = Object.values(latestByPhone).map((item) => {
            let status = "chua-lien-he";
            
            if (["Quan tâm", "Hẹn gọi lại"].includes(item.ketQua)) {
              status = "da-lien-he";
            } else if (
              ["Không bắt máy", "Sai số", "Không quan tâm"].includes(item.ketQua)
            ) {
              status = "chua-thanh-cong";
            }

            return {
              _id: item._id,
              name: item.HoTen,
              email: item.Email,
              phone: item.SoDienThoai,
              level: item.TrinhDo,
              highschool: item.TruongTHPT || "—",
              contactStatus: status,
              contactTimes: item.lanGoi || 0,
              ketQua: item.ketQua,
            };
          });

          console.log("✅ Đã tải thành công:", this.users.length, "học sinh");
        } else {
          this.error = res.data.message || "Không thể tải dữ liệu.";
        }
      } catch (err) {
        console.error("❌ Lỗi khi tải danh sách tư vấn:", err);
        
        if (err.response) {
          this.error = err.response.data?.message || `Lỗi ${err.response.status}: Không thể tải dữ liệu.`;
        } else if (err.request) {
          this.error = "Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.";
        } else {
          this.error = "Đã xảy ra lỗi: " + err.message;
        }
      } finally {
        this.loading = false;
      }
    },

    removeVietnameseTones(str) {
      return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D");
    },

    goToPage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
      }
    },
  },

  mounted() {
    this.fetchConsultations();
  },
};
</script>

<style scoped>
.main-content {
  margin-left: 250px;
  width: calc(100% - 250px);
  max-width: calc(100vw - 250px);
}

.table thead th {
  font-weight: 600;
  white-space: nowrap;
}

.table tbody tr {
  transition: background-color 0.2s ease;
}

.table tbody tr:hover {
  background-color: #f1f9ff;
}

.badge {
  font-size: 1.1rem;
}

.search-box {
  font-size: 1rem;
  padding: 10px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.search-box:focus {
  border-color: #0073e7;
  box-shadow: 0 0 0 0.2rem rgba(0, 115, 231, 0.15);
}

.table-header-custom th {
  background-color: #0073e7 !important;
  color: #fff !important;
  font-weight: 700 !important;
  padding: 15px 12px !important;
  position: sticky;
  top: 0;
  z-index: 10;
}

.status-badge {
  font-size: 1.1rem;
  padding: 0.5em 1em;
  border-radius: 6px;
  font-weight: 600;
}

.btn-lg {
  font-size: 1.2rem;
  border-radius: 8px;
  padding: 12px 24px;
}

.card {
  border: none;
  border-radius: 12px;
  overflow: hidden;
}

.spinner-border {
  animation-duration: 0.75s;
}

/* Phân trang */
.pagination .page-link {
  color: #0073e7;
  border: 1px solid #dee2e6;
  padding: 10px 18px;
  margin: 0 4px;
  border-radius: 6px;
  font-weight: 500;
  font-size: 1.3rem;
  transition: all 0.3s ease;
}

.pagination .page-link:hover {
  background-color: #e7f3ff;
  border-color: #0073e7;
}

.pagination .page-item.active .page-link {
  background-color: #0073e7;
  border-color: #0073e7;
  color: white;
  font-weight: 700;
}

.pagination .page-item.disabled .page-link {
  color: #6c757d;
  pointer-events: none;
  background-color: #f8f9fa;
}

/* Responsive */
@media (max-width: 768px) {
  .search-box {
    width: 100% !important;
    margin-bottom: 10px;
  }
  
  .table-responsive {
    font-size: 0.85rem;
  }
  
  .status-badge {
    font-size: 0.75rem;
    padding: 0.4em 0.8em;
  }
}
</style>