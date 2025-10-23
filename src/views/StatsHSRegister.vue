<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <!-- Header Section -->
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold page-title">
            THỐNG KÊ THEO SỐ LƯỢNG HỌC SINH ĐÃ ĐĂNG KÝ TƯ VẤN
          </h2>
          <button class="btn btn-export fw-semibold" @click="exportPDF">
            <i class="bi bi-file-earmark-pdf me-2"></i> Xuất báo cáo PDF
          </button>
        </div>

        <!-- Stats Cards -->
        <div class="row mb-4">
          <div class="col-md-3 mb-3">
            <div class="stat-card">
              <div class="stat-icon bg-primary">
                <i class="bi bi-people-fill"></i>
              </div>
              <div class="stat-content">
                <h3>{{ totalRegistrations }}</h3>
                <p>Tổng đăng ký</p>
              </div>
            </div>
          </div>
          <div class="col-md-3 mb-3">
            <div class="stat-card">
              <div class="stat-icon bg-success">
                <i class="bi bi-calendar-check"></i>
              </div>
              <div class="stat-content">
                <h3>{{ currentPeriodCount }}</h3>
                <p>{{ currentPeriodLabel }}</p>
              </div>
            </div>
          </div>
          <div class="col-md-3 mb-3">
            <div class="stat-card">
              <div class="stat-icon bg-warning">
                <i class="bi bi-graph-up-arrow"></i>
              </div>
              <div class="stat-content">
                <h3>{{ avgPerPeriod }}</h3>
                <p>Trung bình/kỳ</p>
              </div>
            </div>
          </div>
          <div class="col-md-3 mb-3">
            <div class="stat-card">
              <div class="stat-icon bg-info">
                <i class="bi bi-trophy"></i>
              </div>
              <div class="stat-content">
                <h3>{{ maxPeriodCount }}</h3>
                <p>Cao nhất</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Filter Section -->
        <div class="filter-section mb-4">
          <div class="d-flex align-items-center gap-3 flex-wrap">
            <label for="timeFilter" class="fw-semibold filter-label">
              <i class="bi bi-funnel me-2"></i>Chọn khoảng thời gian:
            </label>
            <select
              id="timeFilter"
              class="form-select filter-select"
              v-model="selectedFilter"
              @change="updateChartData"
            >
              <option value="month">Theo tháng</option>
              <option value="quarter">Theo quý</option>
              <option value="year">Theo năm</option>
            </select>

            <select
              v-if="selectedFilter !== 'year'"
              class="form-select filter-select"
              v-model="selectedYear"
              @change="updateChartData"
            >
              <option v-for="year in availableYears" :key="year" :value="year">
                Năm {{ year }}
              </option>
            </select>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Đang tải...</span>
          </div>
          <p class="mt-3 text-muted">Đang tải dữ liệu thống kê...</p>
        </div>

        <!-- Chart Section -->
        <div v-else class="chart-container">
          <h4 class="chart-title">{{ chartTitle }}</h4>
          <div class="chart-legend">
            <div class="legend-item">
              <span class="legend-dot"></span>
              <span>{{ chartDatasetLabel }}</span>
            </div>
          </div>
          <div class="custom-chart">
            <div class="chart-bars">
              <div
                v-for="(value, index) in chartDatasetData"
                :key="index"
                class="bar-wrapper"
              >
                <div class="bar-value-display">{{ value }}</div>
                <div class="bar-container">
                  <div
                    class="bar"
                    :style="{
                      height: getBarHeight(value) + '%',
                      background: getBarGradient(value),
                    }"
                  >
                    <div class="bar-shimmer"></div>
                  </div>
                </div>
                <div class="bar-label">{{ chartLabels[index] }}</div>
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
import Header from '../components/Header.vue';
import Sidebar from '../components/Sidebar.vue';
import Footer from '../components/Footer.vue';
import { admissionService } from '../services/admission/admission.service';

export default {
  name: 'StatsHSRegister',
  components: { Header, Sidebar, Footer },
  data() {
    return {
      loading: false,
      selectedFilter: 'month',
      selectedYear: new Date().getFullYear(),
      availableYears: [],
      rawData: [],

      chartTitle: 'Biểu đồ số học viên đã đăng ký theo tháng',
      chartDatasetLabel: 'Số HS đã đăng ký',
      chartLabels: [],
      chartDatasetData: [],

      totalRegistrations: 0,
      currentPeriodCount: 0,
      currentPeriodLabel: '',
      avgPerPeriod: 0,
      maxPeriodCount: 0,
    };
  },
  async mounted() {
    await this.loadData();
  },
  methods: {
    async loadData() {
      try {
        this.loading = true;
        const data = await admissionService.getRegistrationStats();
        this.rawData = data;

        this.calculateAvailableYears();
        this.updateChartData();
      } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
        alert('Không thể tải dữ liệu thống kê. Vui lòng thử lại!');
      } finally {
        this.loading = false;
      }
    },

    calculateAvailableYears() {
      const years = this.rawData.map((item) =>
        new Date(item.date).getFullYear()
      );
      const uniqueYears = [...new Set(years)].sort((a, b) => b - a);
      this.availableYears =
        uniqueYears.length > 0 ? uniqueYears : [new Date().getFullYear()];

      if (!this.availableYears.includes(this.selectedYear)) {
        this.selectedYear = this.availableYears[0];
      }
    },

    updateChartData() {
      if (this.selectedFilter === 'month') {
        this.updateMonthChart();
      } else if (this.selectedFilter === 'quarter') {
        this.updateQuarterChart();
      } else if (this.selectedFilter === 'year') {
        this.updateYearChart();
      }
    },

    updateMonthChart() {
      this.chartTitle = `Biểu đồ số học viên đã đăng ký theo tháng năm ${this.selectedYear}`;
      this.chartLabels = Array.from({ length: 12 }, (_, i) => `Tháng ${i + 1}`);
      this.chartDatasetData = new Array(12).fill(0);

      this.rawData.forEach((item) => {
        const date = new Date(item.date);
        if (date.getFullYear() === this.selectedYear) {
          const month = date.getMonth();
          this.chartDatasetData[month]++;
        }
      });

      this.updateStats('tháng này');
    },

    updateQuarterChart() {
      this.chartTitle = `Biểu đồ số học viên đã đăng ký theo quý năm ${this.selectedYear}`;
      this.chartLabels = ['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'];
      this.chartDatasetData = new Array(4).fill(0);

      this.rawData.forEach((item) => {
        const date = new Date(item.date);
        if (date.getFullYear() === this.selectedYear) {
          const quarter = Math.floor(date.getMonth() / 3);
          this.chartDatasetData[quarter]++;
        }
      });

      this.updateStats('quý này');
    },

    updateYearChart() {
      this.chartTitle = 'Biểu đồ số học viên đã đăng ký theo năm';

      const years = [...this.availableYears].slice(0, 5).reverse();
      this.chartLabels = years.map((y) => y.toString());
      this.chartDatasetData = new Array(years.length).fill(0);

      this.rawData.forEach((item) => {
        const year = new Date(item.date).getFullYear();
        const index = years.indexOf(year);
        if (index !== -1) {
          this.chartDatasetData[index]++;
        }
      });

      this.updateStats('năm nay');
    },

    updateStats(periodLabel) {
      this.totalRegistrations = this.rawData.length;
      this.currentPeriodLabel = `Đăng ký ${periodLabel}`;

      const now = new Date();
      let currentCount = 0;

      if (this.selectedFilter === 'month') {
        currentCount = this.chartDatasetData[now.getMonth()];
      } else if (this.selectedFilter === 'quarter') {
        currentCount = this.chartDatasetData[Math.floor(now.getMonth() / 3)];
      } else {
        const currentYearIndex = this.chartLabels.indexOf(
          now.getFullYear().toString()
        );
        currentCount =
          currentYearIndex !== -1 ? this.chartDatasetData[currentYearIndex] : 0;
      }

      this.currentPeriodCount = currentCount;

      const nonZeroData = this.chartDatasetData.filter((d) => d > 0);
      this.avgPerPeriod =
        nonZeroData.length > 0
          ? Math.round(
              nonZeroData.reduce((a, b) => a + b, 0) / nonZeroData.length
            )
          : 0;
      this.maxPeriodCount = Math.max(...this.chartDatasetData, 0);
    },

    exportPDF() {
      alert('Chức năng xuất PDF đang được phát triển!');
    },

    getBarHeight(value) {
      const max = Math.max(...this.chartDatasetData, 1);
      return Math.max((value / max) * 100, 3);
    },

    getBarGradient(value) {
      const intensity = value / Math.max(...this.chartDatasetData, 1);
      return `linear-gradient(180deg, 
        hsla(210, 85%, ${65 + intensity * 15}%, 0.95) 0%, 
        hsla(210, 75%, ${50 + intensity * 15}%, 0.85) 50%,
        hsla(210, 70%, ${40 + intensity * 10}%, 0.8) 100%)`;
    },
  },
};
</script>

<style scoped>
.page-title {
  color: #000066;
  font-size: 1.5rem;
  margin: 0;
}

.btn-export {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  border: none;
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(220, 53, 69, 0.3);
}

.btn-export:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4);
}

/* Stats Cards */
.stat-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
  height: 100%;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: white;
  flex-shrink: 0;
}

.stat-icon.bg-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.bg-success {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.bg-warning {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  color: #333;
}

.stat-icon.bg-info {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-content h3 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  color: #2d3748;
}

.stat-content p {
  margin: 0.5rem 0 0 0;
  color: #718096;
  font-size: 0.9rem;
}

/* Filter Section */
.filter-section {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.filter-label {
  color: #2d3748;
  font-size: 1rem;
  margin: 0;
  white-space: nowrap;
}

.filter-select {
  width: auto;
  min-width: 180px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: white;
}

.filter-select:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  outline: none;
}

/* Chart Container */
.chart-container {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fc 100%);
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(102, 126, 234, 0.1);
}

.chart-title {
  color: #1a202c;
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-align: center;
  letter-spacing: -0.5px;
}

.chart-legend {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  color: #4a5568;
  font-weight: 500;
}

.legend-dot {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
  flex-shrink: 0;
}

.custom-chart {
  width: 100%;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  min-height: 500px;
  padding: 4rem 1rem 0;
  gap: 1.5rem;
  position: relative;
}

.bar-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 70px;
  position: relative;
}

/* <CHANGE> Fixed number display - moved outside bar container to prevent overflow */
.bar-value-display {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  font-weight: 700;
  color: #2d3748;
  background: white;
  padding: 6px 14px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  border: 2px solid #e2e8f0;
  margin-bottom: 12px;
  min-width: 60px;
}

.bar-container {
  width: 100%;
  height: 380px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar {
  width: 90%;
  min-height: 30px;
  border-radius: 10px 10px 0 0;
  position: relative;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(54, 162, 235, 0.3);
  overflow: hidden;
}

.bar:hover {
  transform: scaleY(1.05);
  box-shadow: 0 6px 24px rgba(54, 162, 235, 0.5);
}

.bar::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.8) 50%,
    transparent 100%
  );
  opacity: 0.6;
}

.bar-shimmer {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 100%
  );
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

.bar-label {
  margin-top: 16px;
  font-size: 1rem;
  color: #2d3748;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  letter-spacing: 0.3px;
}

/* Loading */
.spinner-border {
  width: 3rem;
  height: 3rem;
}

/* Responsive */
@media (max-width: 768px) {
  .page-title {
    font-size: 1.2rem;
  }

  .chart-bars {
    min-height: 400px;
    padding: 3rem 0.5rem 0;
  }

  .bar-value-display {
    font-size: 1.2rem;
    padding: 4px 10px;
  }

  .bar-label {
    font-size: 0.9rem;
  }
}
</style>