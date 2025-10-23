<template>
  <div class="sidebar p-3">
    <router-link to="/admin/home" class="navbar-brand mb-0 text-dark header-title">
      TRANG CHỦ
    </router-link>

    <hr class="divider" />

    <!-- Tên Admin -->
    <div class="mb-3">
      <h4 class="fw-bold">
        <i class="bi bi-person-circle me-2 text-primary"></i>ADMIN
      </h4>
      <h5 class="text-dark fs-4">{{userState?.hoTen}}</h5>
    </div>
    <hr class="divider" />

    <!-- Menu -->
    <ul class="nav flex-column gap-2">
      <!-- Quản lý người dùng -->
      <li class="nav-item">
        <button
          class="sidebar-btn w-100 text-start fw-semibold d-flex justify-content-between align-items-center"
          @click="toggleMenu('user')"
        >
          <span><i class="bi bi-people me-2 text-success"></i> Quản lý người dùng</span>
          <i :class="['bi', isUserMenuOpen ? 'bi-caret-down-fill' : 'bi-caret-right-fill']"></i>
        </button>
        <ul v-if="isUserMenuOpen" class="nav flex-column ms-4 mt-1">
          <li>
            <router-link :to="{ name: 'ListUser' }" class="sidebar-sub-btn w-100 text-start">
              Danh sách người dùng
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'AddUser' }" class="sidebar-sub-btn w-100 text-start">
              Thêm người dùng
            </router-link>
          </li>
        </ul>
      </li>

      <!-- Quản lý thông tin tư vấn -->
      <li class="nav-item">
        <button
          class="sidebar-btn w-100 text-start fw-semibold d-flex justify-content-between align-items-center"
          @click="toggleMenu('info')"
        >
          <span><i class="bi bi-folder text-warning me-2"></i> Quản lý thông tin tư vấn</span>
          <i :class="['bi', isInfoMenuOpen ? 'bi-caret-down-fill' : 'bi-caret-right-fill']"></i>
        </button>
        <ul v-if="isInfoMenuOpen" class="nav flex-column ms-4 mt-1">
          <li>
            <router-link :to="{ name: 'ListData' }" class="sidebar-sub-btn w-100 text-start">
              Xem thông tin tư vấn
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'DataSeg' }" class="sidebar-sub-btn w-100 text-start">
              Phân đoạn dữ liệu
            </router-link>
          </li>
        </ul>
      </li>

      <!-- Thống kê -->
      <li class="nav-item">
        <button
          class="sidebar-btn w-100 text-start fw-semibold d-flex justify-content-between align-items-center"
          @click="toggleMenu('stats')"
        >
          <span><i class="bi bi-bar-chart-line me-2 text-info"></i> Thống kê dữ liệu</span>
          <i :class="['bi', isStatsMenuOpen ? 'bi-caret-down-fill' : 'bi-caret-right-fill']"></i>
        </button>

        <ul v-if="isStatsMenuOpen" class="nav flex-column ms-4 mt-1">
          <li>
            <router-link :to="{ name: 'StatsHSRegister' }" class="sidebar-sub-btn w-100 text-start">
              Số HS đăng ký tư vấn
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'StatsHSDaTuVan' }" class="sidebar-sub-btn w-100 text-start">
              Số HS đã được tư vấn
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'StatsTheoTruong' }" class="sidebar-sub-btn w-100 text-start">
              Theo trường THPT
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'StatsTrangThaiTuVan' }" class="sidebar-sub-btn w-100 text-start">
              Thống kê trạng thái tư vấn
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'StatsTheoCanBo' }" class="sidebar-sub-btn w-100 text-start">
              Thống kê theo cán bộ 
            </router-link>
          </li>
        </ul>
      </li>

      <!-- Hồ sơ -->
      <li class="nav-item">
        <router-link 
          :to="{ name: 'ListHoSo' }" 
          class="sidebar-btn w-100 text-start fw-semibold"
        >
          <i class="bi bi-card-checklist me-2 text-primary"></i> Xem danh sách hồ sơ
        </router-link>
      </li>

    </ul>

  </div>
</template>

<script>
export default {
  name: "Sidebar",
  data() {
    return {
      isUserMenuOpen: false,
      isInfoMenuOpen: false,
      isStatsMenuOpen: false,
      userState: {
        hoTen: localStorage.getItem('hoTen') || '',
      }
    };
  },
  methods: {
    toggleMenu(menu) {
      if (menu === "user") {
        this.isUserMenuOpen = !this.isUserMenuOpen;
        localStorage.setItem("menuUser", this.isUserMenuOpen);
      } else if (menu === "info") {
        this.isInfoMenuOpen = !this.isInfoMenuOpen;
        localStorage.setItem("menuInfo", this.isInfoMenuOpen);
      } else if (menu === "stats") {
        this.isStatsMenuOpen = !this.isStatsMenuOpen;
        localStorage.setItem("menuStats", this.isStatsMenuOpen);
      }
    },
  },
  mounted() {
    this.isUserMenuOpen = localStorage.getItem("menuUser") === "true";
    this.isInfoMenuOpen = localStorage.getItem("menuInfo") === "true";
    this.isStatsMenuOpen = localStorage.getItem("menuStats") === "true";
  }

};
</script>


<style scoped>
.sidebar {
  width: 250px;
  display: flex;
  flex-direction: column;
  background-color: #e6e6e6;
  min-height: 100vh;
}

/* nút sidebar */
.sidebar-btn {
  border: none; 
  border-radius: 10px;
  transition: all 0.2s;
  font-size: 14px;
  padding: 10px 12px;
  color: black;
  background-color: transparent;
  font-weight: 600; 
  text-align: left;
}

.sidebar-btn:hover,
.sidebar-sub-btn:hover {
  background-color: #e6f0ff; /* xanh nhạt */
  color: #0d6efd; /* chữ xanh */
}


.sidebar-sub-btn {
  display: block;           
  border: none;
  border-radius: 8px;
  font-size: 14px;
  padding: 8px 12px;
  padding-left: 28px;
  color: black;           
  background-color: transparent;
  font-weight: 600;       
  margin-bottom: 4px;     
  text-align: left;
}

/* 
.sidebar-sub-btn:last-child {
  margin-bottom: 0; 
} */

.sidebar-btn:active,
.sidebar-sub-btn:active {
  background-color: #c2daff !important;
  color: #0058dc !important;
  border-radius: 8px;
  font-weight: 700;
}

.search-box {
  font-size: 1.3rem;
  padding: 10px;
}

.divider {
  border-color: rgba(0, 0, 0, 0.466);
  margin: 0.5rem 0 1rem;
}

.header-title {
  font-size: 2rem; 
  font-weight: bold;
}
</style>
