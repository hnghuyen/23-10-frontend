<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main-content" style="flex: 1; overflow-x: hidden;">
      <Header />

      <div class="p-4">
        <h2 class="mb-4 fw-bold" style="color: #000066;">
          DANH SÁCH LIÊN HỆ HỌC SINH
        </h2>

        <!-- Tabs lần gọi -->
        <ul class="nav nav-tabs mb-4">
          <li class="nav-item" v-for="lan in 5" :key="lan">
            <button
              class="nav-link"
              :class="{ active: lanGoiHienTai === lan }"
              @click="chonLanGoi(lan)"
            >
              Lần {{ lan }}
              <span v-if="demSoLuong[lan]" class="badge bg-info ms-2">
                {{ demSoLuong[lan] }}
              </span>
            </button>
          </li>
        </ul>

        <!-- Thanh tìm kiếm -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <input
            v-model="searchQuery"
            type="text"
            class="form-control w-50"
            placeholder="🔍 Tìm kiếm theo tên, SĐT, email..."
          />
          <div class="text-muted">
            Tổng số: <strong>{{ filteredList.length }}</strong> học sinh
          </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center my-5">
          <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Đang tải...</span>
          </div>
          <p class="mt-3">Đang tải dữ liệu lần {{ lanGoiHienTai }}...</p>
        </div>

        <!-- Error -->
        <div v-else-if="error" class="alert alert-danger">
          <i class="bi bi-exclamation-triangle me-2"></i>
          {{ error }}
          <button @click="loadData" class="btn btn-sm btn-outline-danger ms-3">
            🔄 Thử lại
          </button>
        </div>

        <!-- Không có dữ liệu -->
        <div v-else-if="danhSach.length === 0" class="alert alert-info text-center py-5">
          <i class="bi bi-inbox" style="font-size: 3rem;"></i>
          <h4 class="mt-3">Không có học sinh nào cần liên hệ</h4>
          <p class="text-muted" v-if="lanGoiHienTai === 1">
            Tất cả học sinh được phân công đã được gọi hoặc chưa có học sinh nào được phân công.
          </p>
          <p class="text-muted" v-else>
            Không có học sinh nào cần gọi lại ở lần {{ lanGoiHienTai }}.
          </p>
        </div>

        <!-- Bảng dữ liệu -->
        <div v-else class="card shadow-sm">
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-header-custom">
                  <tr>
                    <th style="width: 50px;">STT</th>
                    <th>Họ tên</th>
                    <th>Số điện thoại</th>
                    <th>Email</th>
                    <th>Trường THPT</th>
                    <th v-if="lanGoiHienTai > 1" class="text-center">Kết quả lần trước</th>
                    <th class="text-center">Kết quả hiện tại</th>
                    <th class="text-center">Thao tác</th>
                  </tr>
                </thead>

                <tbody>
                  <tr v-for="(item, index) in paginatedList" :key="item._id">
                    <td class="text-center">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                    <td class="fw-semibold text-primary">
                      {{ item.thongTinTuVan?.HoTen || '—' }}
                    </td>
                    <td>
                      {{ item.thongTinTuVan?.SoDienThoai || '—' }}
                    </td>
                    <td class="text-muted">{{ item.thongTinTuVan?.Email || '—' }}</td>
                    <td class="text-muted">
                      {{ item.thongTinTuVan?.TruongTHPT?.T_tenTruong || '—' }}
                    </td>

                    <!-- Kết quả lần trước (nếu có) -->
                    <td v-if="lanGoiHienTai > 1" class="text-center">
                      <span class="badge bg-secondary">
                        {{ item.ketQuaLanTruoc || '—' }}
                      </span>
                    </td>

                    <!-- Kết quả hiện tại -->
                    <td class="text-center">
                      <span
                        class="badge"
                        :class="{
                          'bg-warning': item.ketQua === 'Chưa gọi',
                          'bg-info': item.ketQua === 'Không bắt máy',
                          'bg-primary': item.ketQua === 'Hẹn gọi lại',
                          'bg-success': item.ketQua === 'Quan tâm',
                          'bg-danger': ['Sai số', 'Không quan tâm'].includes(item.ketQua),
                        }"
                      >
                        {{ item.ketQua }}
                      </span>
                    </td>

                    <!-- Thao tác -->
                    <td class="text-center">
                      <button
                        class="btn btn-sm btn-primary"
                        @click="moModalCapNhat(item)"
                        :disabled="item.ketThucLienLac"
                      >
                        <i class="bi bi-telephone-fill me-1"></i>
                        {{ item.ketThucLienLac ? 'Đã kết thúc' : 'Cập nhật' }}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <!-- Phân trang -->
            <div class="card-footer bg-white border-0 pt-3 pb-3" v-if="totalPages > 1">
              <nav>
                <ul class="pagination justify-content-center mb-0">
                  <!-- Nút Previous -->
                  <li class="page-item" :class="{ disabled: currentPage === 1 }">
                    <button class="page-link" @click="goToPage(currentPage - 1)" :disabled="currentPage === 1">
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
                    <button class="page-link" @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages">
                      Sau ›
                    </button>
                  </li>
                </ul>
              </nav>
              
              <!-- Thông tin trang -->
              <div class="text-center text-muted mt-2" style="font-size: 1.1rem;">
                Trang {{ currentPage }} / {{ totalPages }} ({{ paginatedList.length }} học sinh)
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>

    <!-- Modal cập nhật kết quả -->
    <div
      class="modal fade"
      id="modalCapNhat"
      tabindex="-1"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Cập nhật kết quả cuộc gọi</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">Học sinh:</label>
              <p>{{ itemDangChon?.thongTinTuVan?.HoTen }}</p>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Số điện thoại:</label>
              <p>{{ itemDangChon?.thongTinTuVan?.SoDienThoai }}</p>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Lần gọi:</label>
              <p>{{ itemDangChon?.lanGoi }}</p>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Kết quả <span class="text-danger">*</span></label>
              <select class="form-select" v-model="ketQuaMoi">
                <option value="">-- Chọn kết quả --</option>
                <option value="Không bắt máy">Không bắt máy</option>
                <option value="Sai số">Sai số</option>
                <option value="Hẹn gọi lại">Hẹn gọi lại</option>
                <option value="Quan tâm">Quan tâm</option>
                <option value="Không quan tâm">Không quan tâm</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Hủy
            </button>
            <button
              type="button"
              class="btn btn-primary"
              @click="capNhatKetQua"
              :disabled="!ketQuaMoi || dangCapNhat"
            >
              <span v-if="dangCapNhat">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Đang lưu...
              </span>
              <span v-else>
                <i class="bi bi-check-circle me-1"></i>
                Lưu kết quả
              </span>
            </button>
          </div>
        </div>
      </div>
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
  name: "CB_LienHeHocSinh",
  components: { Sidebar, Header, Footer },

  data() {
    return {
      lanGoiHienTai: 1,
      danhSach: [],
      demSoLuong: {},
      loading: false,
      error: null,
      searchQuery: "",
      
      // Phân trang
      currentPage: 1,
      itemsPerPage: 10,

      // Modal
      itemDangChon: null,
      ketQuaMoi: "",
      dangCapNhat: false,
    };
  },

  computed: {
    filteredList() {
      if (!this.searchQuery.trim()) {
        return this.danhSach;
      }

      const query = this.searchQuery.toLowerCase();
      return this.danhSach.filter((item) => {
        const hs = item.thongTinTuVan;
        return (
          hs?.HoTen?.toLowerCase().includes(query) ||
          hs?.SoDienThoai?.includes(query) ||
          hs?.Email?.toLowerCase().includes(query)
        );
      });
    },

    paginatedList() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredList.slice(start, end);
    },
    
    totalPages() {
      return Math.ceil(this.filteredList.length / this.itemsPerPage);
    }
  },

  watch: {
    searchQuery() {
      this.currentPage = 1;
    }
  },

  methods: {
    async chonLanGoi(lan) {
      this.lanGoiHienTai = lan;
      this.searchQuery = "";
      this.currentPage = 1;
      await this.loadData();
    },

    async loadData() {
      try {
        this.loading = true;
        this.error = null;

        if (!userState._id) {
          this.error = "Không tìm thấy thông tin cán bộ. Vui lòng đăng nhập lại.";
          return;
        }

        const url = `http://localhost:3000/api/admission/cuoc-goi/lan/${this.lanGoiHienTai}?canBoId=${userState._id}`;
        console.log("📡 Gọi API:", url);

        const res = await axios.get(url);
        console.log("📦 Dữ liệu nhận:", res.data);

        if (res.data.success) {
          this.danhSach = res.data.data || [];
          console.log(`✅ Đã tải ${this.danhSach.length} học sinh lần ${this.lanGoiHienTai}`);
        } else {
          this.error = res.data.message || "Không thể tải dữ liệu.";
        }
      } catch (err) {
        console.error("❌ Lỗi khi tải dữ liệu:", err);
        
        if (err.response) {
          this.error = err.response.data?.message || `Lỗi ${err.response.status}`;
        } else if (err.request) {
          this.error = "Không thể kết nối đến server.";
        } else {
          this.error = "Đã xảy ra lỗi: " + err.message;
        }
      } finally {
        this.loading = false;
      }
    },

    async loadDemSoLuong() {
      try {
        for (let lan = 1; lan <= 5; lan++) {
          const res = await axios.get(
            `http://localhost:3000/api/admission/cuoc-goi/lan/${lan}?canBoId=${userState._id}`
          );
          if (res.data.success) {
            this.demSoLuong[lan] = res.data.data.length;
          }
        }
      } catch (err) {
        console.error("❌ Lỗi khi đếm số lượng:", err);
      }
    },

    moModalCapNhat(item) {
      this.itemDangChon = item;
      this.ketQuaMoi = "";
      
      const modalElement = document.getElementById('modalCapNhat');
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    },

    async capNhatKetQua() {
      if (!this.ketQuaMoi) {
        alert("Vui lòng chọn kết quả!");
        return;
      }

      try {
        this.dangCapNhat = true;

        const url = `http://localhost:3000/api/admission/cuoc-goi/${this.itemDangChon._id}`;
        
        console.log("🔄 Cập nhật cuộc gọi:", this.itemDangChon._id);
        console.log("📝 Kết quả mới:", this.ketQuaMoi);

        const res = await axios.put(url, {
          ketQua: this.ketQuaMoi,
          canBo: userState._id,
        });

        if (res.data.success) {
          console.log("✅ Cập nhật thành công!");
          
          const modalElement = document.getElementById('modalCapNhat');
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal.hide();
          
          await this.loadData();
          await this.loadDemSoLuong();
          
          alert("✅ Cập nhật kết quả thành công!");
        } else {
          alert("❌ " + (res.data.message || "Cập nhật thất bại"));
        }
      } catch (err) {
        console.error("❌ Lỗi khi cập nhật:", err);
        alert("❌ Lỗi: " + (err.response?.data?.message || err.message));
      } finally {
        this.dangCapNhat = false;
      }
    },

    goToPage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
  },

  async mounted() {
  // ✅ Lấy tham số 'lan' từ URL (ví dụ: /cbts/lienhe/3)
    const lanTuURL = parseInt(this.$route.params.lan);

    if (lanTuURL && lanTuURL >= 1 && lanTuURL <= 5) {
      this.lanGoiHienTai = lanTuURL;
    }

    await this.loadData();
    await this.loadDemSoLuong();
  },

};
</script>

<style scoped>
.admin-dashboard {
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;
}

.main-content {
  margin-left: 250px;
  width: calc(100% - 250px);
  max-width: calc(100vw - 250px);
}

.nav-tabs .nav-link {
  color: #555;
  font-weight: 600;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.nav-tabs .nav-link:hover {
  border-color: #0073e7;
  color: #0073e7;
}

.nav-tabs .nav-link.active {
  color: #fff;
  background-color: #0073e7;
  border-color: #0073e7;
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

.table-header-custom th {
  background-color: #0073e7 !important;
  color: #fff !important;
  font-weight: 700 !important;
  padding: 15px 12px !important;
}

.badge {
  font-size: 1.1rem;
  padding: 0.5em 1em;
  border-radius: 6px;
}

.btn-sm {
  font-size: 1.1rem;
  padding: 0.4rem 0.8rem;
}

.modal-body label {
  color: #333;
}

.modal-body p {
  color: #666;
  margin-bottom: 0;
}

.modal-body .form-label {
  font-size: 1.2rem;  /* Label to hơn */
}

.modal-body .form-select {
  font-size: 1.3rem;  
  padding: 0.75rem 1rem;  /* Padding lớn hơn */
}

.modal-footer .btn {
  font-size: 1.2rem;  /* Nút to hơn */
  padding: 0.75rem 1.5rem;  /* Padding lớn hơn */
}

.modal-title {
  font-size: 1.6rem;  /* Tiêu đề modal to hơn */
}

.modal-body p {
  font-size: 1.5rem;  /* Text thông tin to hơn */
  margin-bottom: 0.5rem;  /* Thêm khoảng cách */
}

/* Phân trang */
.pagination {
  margin: 0;
}

.pagination .page-link {
  color: #0073e7;
  border: 1px solid #dee2e6;
  padding: 12px 18px;
  margin: 0 4px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 1.3rem;
  transition: all 0.3s ease;
  cursor: pointer;
  background-color: #fff;
}

.pagination .page-link:hover:not(:disabled) {
  background-color: #e7f3ff;
  border-color: #0073e7;
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(0, 115, 231, 0.2);
}

.pagination .page-item.active .page-link {
  background-color: #0073e7;
  border-color: #0073e7;
  color: white;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(0, 115, 231, 0.3);
}

.pagination .page-item.disabled .page-link {
  color: #6c757d;
  pointer-events: none;
  background-color: #f8f9fa;
  border-color: #dee2e6;
  cursor: not-allowed;
  opacity: 0.6;
}

.pagination .page-link:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.card-footer {
  background-color: #fff;
  border-top: 1px solid #e9ecef;
}

/* Responsive */
@media (max-width: 768px) {
  .main-content {
    width: 100% !important;
    max-width: 100vw !important;
  }

  .table-responsive {
    font-size: 0.85rem;
  }

  .badge {
    font-size: 0.75rem;
    padding: 0.4em 0.8em;
  }

  .pagination .page-link {
    padding: 6px 12px;
    font-size: 0.9rem;
    margin: 0 2px;
  }
}
</style>