<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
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
                <tr
                  v-for="(hoso, index) in filteredHoSo"
                  :key="hoso._id"
                >
                  <td>{{ index + 1 }}</td>
                  <td class="fw-semibold text-primary">{{ hoso.HoTen }}</td>
                  <td>{{ hoso.SoDienThoai }}</td>
                  <td>
                      {{ hoso.Email }}
                  </td>
                  <td class="text-center">
                    <button
                      class="btn btn-sm btn-outline-primary fs-5 me-2"
                      @click="viewHoSo(hoso)"
                    >
                      <i class="bi bi-eye"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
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
              <!-- Thông tin cá nhân -->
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

              <!-- Địa chỉ liên hệ -->
              <h4 class="fw-bold mt-4 mb-3" style="color: #000066;">ĐỊA CHỈ LIÊN HỆ</h4>
              <div class="row">
                <div class="col-12"><p><strong>Số điện thoại:</strong> {{ selectedHoSo.SoDienThoai }}</p></div>
                <div class="col-12"><p><strong>Email:</strong> {{ selectedHoSo.Email }}</p></div>
                <div class="col-12"><p><strong>Địa chỉ:</strong> {{ selectedHoSo.DiaChi }}</p></div>
              </div>
            </div>

            <!-- BÊN PHẢI -->
            <div class="col-md-6 ps-3">
              <!-- Thông tin lớp 12 -->
              <h4 class="fw-bold mb-3" style="color: #000066;">THÔNG TIN LỚP 12</h4>
              <div class="row">
                <div class="col-12"><p><strong>Tên trường:</strong> {{ selectedHoSo.TruongTHPT?.T_tenTruong }}</p></div>
                <div class="col-12"><p><strong>Địa chỉ trường:</strong> {{ selectedHoSo.TruongTHPT?.T_diaChi }}</p></div>
              </div>

              <!-- Điểm theo tổ hợp -->
              <h4 class="fw-bold mt-4 mb-3" style="color: #000066;">ĐIỂM XÉT TUYỂN</h4>
              <div class="row">
                <div class="col-12"><p><strong>Tổ hợp:</strong> {{ selectedHoSo.ToHop }}</p></div>
                <div class="col-12">
                  <p>
                    <strong>Điểm:</strong>
                    {{ selectedHoSo.Diem1 }}, {{ selectedHoSo.Diem2 }}, {{ selectedHoSo.Diem3 }}
                  </p>
                </div>
              </div>

              <!-- Minh chứng -->
              <h4 class="fw-bold mt-4 mb-3" style="color: #000066;">MINH CHỨNG</h4>
              <p><strong>Ảnh thẻ:</strong>
                <a :href="selectedHoSo.AnhThe" target="_blank" class="text-primary text-decoration-underline">
                  {{ selectedHoSo.AnhThe }}
                </a>
              </p>
              <p><strong>Học bạ:</strong>
                <a :href="selectedHoSo.HocBa" target="_blank" class="text-primary text-decoration-underline">
                  {{ selectedHoSo.HocBa }}
                </a>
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
import Sidebar from "@/components/Sidebar.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";

export default {
  name: "ListHoSo",
  components: { Sidebar, Header, Footer },
  data() {
    return {
      search: "",
      selectedHoSo: null,
      hosos: [
        {
          _id: 1,
          HoTen: "Nguyễn Văn A",
          NgaySinh: "2004-05-10",
          GioiTinh: "nam",
          CCCD: "123456789012",
          NgayCap: "2020-01-01",
          NoiCap: "Công an Cần Thơ",
          SoDienThoai: "0901234567",
          Email: "vana@example.com",
          DiaChi: "123, Quận Ninh Kiều, Cần Thơ",
          TruongTHPT: { T_diaChi: "Ninh Kiều - Cần Thơ", T_tenTruong: "THPT Chuyên Lý Tự Trọng" },
          ToHop: "A00",
          Diem1: 8.5,
          Diem2: 7.8,
          Diem3: 9.0,
          AnhThe: "anh1.jpg",
          HocBa: "hocba1.pdf",
        },
        {
          _id: 2,
          HoTen: "Trần Thị B",
          NgaySinh: "2005-08-20",
          GioiTinh: "nu",
          CCCD: "987654321098",
          NgayCap: "2021-02-15",
          NoiCap: "Công an Hậu Giang",
          SoDienThoai: "0912345678",
          Email: "thib@example.com",
          DiaChi: "45, Quận Bình Thủy, Cần Thơ",
          TruongTHPT: { T_diaChi: "Bình Thủy - Cần Thơ", T_tenTruong: "THPT Châu Văn Liêm" },
          ToHop: "D01",
          Diem1: 7.5,
          Diem2: 8.0,
          Diem3: 8.2,
          AnhThe: "anh2.png",
          HocBa: "hocba2.pdf",
        },
      ],
    };
  },
  computed: {
    filteredHoSo() {
      return this.hosos.filter(
        (h) =>
          h.HoTen.toLowerCase().includes(this.search.toLowerCase()) ||
          h.SoDienThoai.includes(this.search) ||
          h.HocBa.toLowerCase().includes(this.search.toLowerCase())
      );
    },
  },
  methods: {
    viewHoSo(hoso) {
      this.selectedHoSo = hoso;
      const modal = new bootstrap.Modal(this.$refs.hosoModal);
      modal.show();
    },
    deleteHoSo(hoso) {
      console.log("Xóa hồ sơ:", hoso);
      // gọi API xóa
    },
    formatDate(date) {
      if (!date) return "";
      return new Date(date).toLocaleDateString("vi-VN");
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
