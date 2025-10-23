<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main main-content d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <h2 class="mb-4 fw-bold" style="color: #000066;">DANH SÁCH HỒ SƠ</h2>

        <!-- Thanh công cụ -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <input
            type="text"
            class="form-control form-control-sm w-25 search-box"
            placeholder="🔍 Tìm kiếm..."
            v-model="search"
          />
        </div>

        <!-- Bảng danh sách hồ sơ -->
        <div class="card shadow-sm">
          <div class="card-body p-0">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-header-custom">
                <tr>
                  <th>STT</th>
                  <th>Họ tên</th>
                  <th>Số điện thoại</th>
                  <th>Email</th>
                  <th class="text-center">Xem hồ sơ</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="(hoso, index) in filteredHoSo" :key="hoso._id">
                  <td>{{ index + 1 }}</td>
                  <td class="fw-semibold text-primary">{{ hoso.HoTen }}</td>
                  <td>{{ hoso.SoDienThoai }}</td>
                  <td>{{ hoso.Email }}</td>
                  <td class="text-center">
                    <button
                      class="btn btn-sm btn-outline-primary fs-5 me-2"
                      @click="viewHoSo(hoso._id)"
                    >
                      <i class="bi bi-eye"></i>
                    </button>

                  </td>
                </tr>
                <tr v-if="!filteredHoSo.length && !loading">
                  <td colspan="5" class="text-center text-muted py-3">
                    Không có hồ sơ nào phù hợp.
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-if="loading" class="text-center py-3 text-primary fw-bold">
              Đang tải dữ liệu...
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>

    <!-- Modal xem hồ sơ -->
    <div
      class="modal fade"
      id="hosoModal"
      tabindex="-1"
      aria-labelledby="hosoModalLabel"
      aria-hidden="true"
      ref="hosoModal"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title fw-bold text-primary" id="hosoModalLabel">
              THÔNG TIN HỒ SƠ
            </h3>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body" v-if="selectedHoSo">
            <div class="row">
              <!-- BÊN TRÁI -->
              <div class="col-md-6 border-end pe-3">
                <h4 class="fw-bold mb-3" style="color: #000066;">THÔNG TIN CÁ NHÂN</h4>
                <div class="row">
                  <div class="col-12"><p><strong>Họ tên:</strong> {{ selectedHoSo.HoTen }}</p></div>
                  <div class="col-12"><p><strong>Ngày sinh:</strong> {{ formatDate(selectedHoSo.NgaySinh) }}</p></div>
                  <div class="col-12"><p><strong>Giới tính:</strong> {{ selectedHoSo.GioiTinh === 'nam' ? 'Nam' : 'Nữ' }}</p></div>
                </div>
                <div class="row">
                  <div class="col-12"><p><strong>CCCD:</strong> {{ selectedHoSo.CCCD }}</p></div>
                  <div class="col-12"><p><strong>Ngày cấp:</strong> {{ formatDate(selectedHoSo.NgayCap) }}</p></div>
                  <div class="col-12"><p><strong>Nơi cấp:</strong> {{ selectedHoSo.NoiCap }}</p></div>
                </div>

                <h4 class="fw-bold mt-4 mb-3" style="color: #000066;">ĐỊA CHỈ LIÊN HỆ</h4>
                <div class="row">
                  <div class="col-12"><p><strong>Số điện thoại:</strong> {{ selectedHoSo.SoDienThoai }}</p></div>
                  <div class="col-12"><p><strong>Email:</strong> {{ selectedHoSo.Email }}</p></div>
                  <div class="col-12"><p><strong>Địa chỉ:</strong> {{ selectedHoSo.DiaChi }}</p></div>
                </div>
              </div>

              <!-- BÊN PHẢI -->
              <div class="col-md-6 ps-3">
                <h4 class="fw-bold mb-3" style="color: #000066;">THÔNG TIN LỚP 12</h4>
                <div class="row">
                  <div class="col-12"><p><strong>Tên trường:</strong> {{ selectedHoSo.TruongTHPT?.T_tenTruong }}</p></div>
                  <div class="col-12"><p><strong>Địa chỉ trường:</strong> {{ selectedHoSo.TruongTHPT?.T_diaChi }}</p></div>
                </div>

                <h4 class="fw-bold mt-4 mb-3" style="color: #000066;">ĐIỂM XÉT TUYỂN</h4>
                <div class="row">
                  <div class="col-12"><p><strong>Tổ hợp:</strong> {{ selectedHoSo.ToHop }}</p></div>
                  <div class="col-12">
                    <p><strong>Điểm:</strong>
                      {{ selectedHoSo.Diem1 }}, {{ selectedHoSo.Diem2 }}, {{ selectedHoSo.Diem3 }}
                    </p>
                  </div>
                </div>

                <h4 class="fw-bold mt-4 mb-3" style="color: #000066;">MINH CHỨNG</h4>
                <p>
                  <strong>Ảnh thẻ:</strong>
                  <a
                    v-if="selectedHoSo.AnhThe"
                    :href="selectedHoSo.AnhThe"
                    target="_blank"
                    class="text-primary text-decoration-underline ms-1"
                  >
                    Xem ảnh thẻ
                  </a>
                  <span v-else class="text-muted ms-1">Chưa có ảnh thẻ</span>
                </p>
                <p>
                  <strong>Học bạ:</strong>
                  <a
                    v-if="selectedHoSo.HocBa"
                    :href="selectedHoSo.HocBa"
                    target="_blank"
                    class="text-primary text-decoration-underline ms-1"
                  >
                    Xem học bạ
                  </a>
                  <span v-else class="text-muted ms-1">Chưa có học bạ</span>
                </p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from "@/components/Sidebar_CBTS.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import axios from "axios";

export default {
  name: "ListHoSo",
  components: { Sidebar, Header, Footer },
  data() {
    return {
      search: "",
      selectedHoSo: null,
      hosos: [],
      loading: false,
      error: null,
    };
  },
  computed: {
    filteredHoSo() {
      return this.hosos.filter(
        (h) =>
          h.HoTen.toLowerCase().includes(this.search.toLowerCase()) ||
          h.SoDienThoai.includes(this.search) ||
          h.Email.toLowerCase().includes(this.search.toLowerCase())
      );
    },
  },
  methods: {
    async fetchHoSo() {
      this.loading = true;
      this.error = null;
      try {
        const res = await axios.get("http://localhost:3000/api/admission/all");
        this.hosos = res.data.data || []; // đảm bảo luôn là mảng
      } catch (err) {
        console.error("❌ Lỗi khi tải hồ sơ:", err);
        this.error = "Không thể tải danh sách hồ sơ";
      } finally {
        this.loading = false;
      }
    },

    async viewHoSo(id) {
      if (!id) {
        console.warn("⚠️ Hồ sơ không hợp lệ:", id);
        return;
      }
      try {
        const res = await axios.get(`http://localhost:3000/api/admission/detail/${id}`);
        this.selectedHoSo = res.data.data;

        if (!this.selectedHoSo) {
          console.warn("⚠️ Không có dữ liệu hồ sơ trả về");
          return;
        }

        const modal = new bootstrap.Modal(document.getElementById("hosoModal"));
        modal.show();
      } catch (error) {
        console.error("❌ Lỗi khi lấy chi tiết hồ sơ:", error);
      }
    },

    formatDate(date) {
      if (!date) return "";
      return new Date(date).toLocaleDateString("vi-VN");
    },
  },
  mounted() {
    this.fetchHoSo();
  }
};
</script>



<style>

.main-content {
  margin-left: 250px;
  width: calc(100% - 250px);
  max-width: calc(100vw - 250px);
}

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
  font-size: 1.1rem;
  padding: 8px;
}

.table-header-custom th {
  background-color: #0073e7 !important;
  color: #fff !important;
  font-weight: 700 !important;
}

.modal-lg {
  max-width: 800px;
}

</style>
