<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <h2 class="mb-4 fw-bold title-text">DANH SÁCH CÁN BỘ TUYỂN SINH</h2>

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
                  <th>Giới tính</th>
                  <th>Ngày sinh</th>
                  <th>Tên đăng nhập</th>
                  <th class="text-center">Hành động</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="(user, index) in paginatedUsers" :key="user._id">
                  <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                  <td class="fw-semibold text-primary">{{ user.CBT_hoTen }}</td>
                  <td>{{ user.CBT_email }}</td>
                  <td>{{ user.CBT_soDienThoai }}</td>
                  <td>{{ user.CBT_gioiTinh }}</td>
                  <td>{{ formatDate(user.CBT_ngaySinh) }}</td>
                  <td>{{ user.CBT_taiKhoan?.TK_tenDangNhap }}</td>
                  <td class="text-center">
                    <button
                      class="btn btn-sm btn-outline-danger fs-5"
                      @click="deleteUser(user)"
                    >
                      <i class="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>

                <tr v-if="filteredUsers.length === 0">
                  <td colspan="8" class="text-center py-3 text-muted">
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
import Sidebar from '@/components/Sidebar.vue';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import { admissionService } from '../services/admission/admission.service';

export default {
  name: 'ListUser',
  components: { Sidebar, Header, Footer },
  data() {
    return {
      users: [],
      searchTerm: '',
      currentPage: 1,
      itemsPerPage: 10,
    };
  },

  async mounted() {
    try {
      const response = await admissionService.getAllAdmissionCounselor();
      this.users = response;
    } catch (error) {
      console.error('❌ Lỗi khi lấy danh sách cán bộ:', error);
      alert('Không thể tải danh sách cán bộ tuyển sinh!');
    }
  },

  computed: {
    filteredUsers() {
      if (!this.searchTerm.trim()) return this.users;
      const term = this.searchTerm.toLowerCase();
      return this.users.filter((u) =>
        [u.CBT_hoTen, u.CBT_email, u.CBT_soDienThoai, u.CBT_gioiTinh]
          .filter(Boolean)
          .some((val) => val.toLowerCase().includes(term))
      );
    },
    totalPages() {
      return Math.ceil(this.filteredUsers.length / this.itemsPerPage) || 1;
    },
    paginatedUsers() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredUsers.slice(start, end);
    },
  },

  watch: {
    searchTerm() {
      this.currentPage = 1; // reset về trang đầu khi tìm kiếm
    },
  },

  methods: {
    formatDate(date) {
      if (!date) return '';
      return new Date(date).toLocaleDateString('vi-VN');
    },
    async deleteUser(user) {
      if (!confirm(`Bạn có chắc muốn xóa ${user.CBT_hoTen}?`)) return;
      try {
        await admissionService.deleteAdmissionCounselor(user._id);
        this.users = this.users.filter((u) => u._id !== user._id);
        alert('Xóa cán bộ tuyển sinh thành công!');
      } catch (error) {
        console.error('❌ Lỗi khi xóa cán bộ:', error);
        alert('Lỗi khi xóa cán bộ tuyển sinh!');
      }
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

.title-text {
  color: #000066;
}

.search-box {
  border: 1px solid #ccc;
  transition: 0.3s;
}
.search-box:focus {
  border-color: #000066;
  box-shadow: 0 0 5px rgba(0, 0, 102, 0.3);
}

.table-header-custom {
  background-color: #000066;
  color: white;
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
