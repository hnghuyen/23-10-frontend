<template>
  <div
    class="sidebar-header d-flex align-items-center justify-content-between mb-3 header-bar"
  >
    <!-- Logo + tiêu đề -->
    <div class="d-flex align-items-center">
      <img src="/image/logo_login.png" alt="Logo" class="logo me-2" />
      <h3 class="fw-bold mb-0 text-white">HTQL TUYỂN SINH</h3>
    </div>

    <!-- Nút đăng xuất -->
    <button
      class="btn-logout d-flex align-items-center gap-1 px-3 py-2"
      @click="handleLogout"
    >
      <i class="bi bi-box-arrow-right"></i>
      <span>Đăng xuất</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'Header',
  methods: {
    async handleLogout() {
      try {
        // ✅ Xóa toàn bộ thông tin lưu trong localStorage
        localStorage.removeItem('_id');
        localStorage.removeItem('role');
        localStorage.removeItem('hoTen');

        // ✅ Chuyển hướng về trang đăng nhập
        this.$router.push('/');
      } catch {
        alert('Đã xảy ra lỗi!!!');
      }
    },
  },
};
</script>

<style scoped>
.navbar {
  height: 60px;
}
.header-title {
  font-size: 2rem;
  font-weight: bold;
}
.sidebar-header .logo {
  width: 50px;
  height: 50px;
  object-fit: contain;
}

.header-bar {
  background-color: #000066;
  padding: 10px 15px;
}

.btn-logout {
  background-color: #dc3545 !important;
  color: white !important;
  font-weight: 600;
  font-size: 14px;
  border: none;
  border-radius: 12px;
  padding: 12px;
  transition: all 0.3s;
}

.btn-logout:hover {
  background-color: #b02a37 !important;
  transform: scale(1.02);
}
</style>
