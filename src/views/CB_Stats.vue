<template>
  <div class="page-wrapper">
    <Sidebar />
    <div class="dashboard">
      <div class="header-wrapper">
        <Header />
      </div>
      
      <div class="header">
        <div class="header-content">
          <h1 class="title">Hệ Thống Quản Lý Tuyển Sinh</h1>
          <p class="subtitle">Thống kê và phân tích dữ liệu tư vấn</p>
        </div>
        <div class="filter-section">
          <label>Quý:</label>
          <select v-model="selectedQuy" @change="loadData" class="month-select">
            <option value="1">Quý 1/2025</option>
            <option value="2">Quý 2/2025</option>
            <option value="3">Quý 3/2025</option>
            <option value="4">Quý 4/2025</option>
          </select>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center my-5">
        <div class="spinner-border text-light" style="width: 3rem; height: 3rem;">
          <span class="visually-hidden">Đang tải...</span>
        </div>
        <p class="mt-3 text-white">Đang tải dữ liệu thống kê...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="alert alert-danger mx-3">
        <i class="bi bi-exclamation-triangle me-2"></i>
        {{ error }}
        <button @click="loadData" class="btn btn-sm btn-outline-danger ms-3">
          🔄 Thử lại
        </button>
      </div>

      <!-- Content -->
      <div v-else>
        <!-- Tổng quan -->
        <div class="summary-cards">
          <div class="card card-primary">
            <div class="card-icon icon-total"></div>
            <div class="card-content">
              <div class="card-value">{{ tongQuan.tongLienHe }}</div>
              <div class="card-label">Tổng liên hệ</div>
            </div>
          </div>
          <div class="card card-success">
            <div class="card-icon icon-interested"></div>
            <div class="card-content">
              <div class="card-value">{{ tongQuan.quanTam }}</div>
              <div class="card-label">Quan tâm</div>
            </div>
          </div>
          <div class="card card-warning">
            <div class="card-icon icon-pending"></div>
            <div class="card-content">
              <div class="card-value">{{ tongQuan.chuaGoi }}</div>
              <div class="card-label">Chưa gọi</div>
            </div>
          </div>
        </div>

        <!-- Biểu đồ -->
        <div class="charts-container">
          <!-- Biểu đồ cột -->
          <div class="chart-card">
            <div class="chart-header">
              <h2 class="chart-title">Thống Kê Trạng Thái Tư Vấn</h2>
              <p class="chart-description">Phân bố theo từng trạng thái</p>
            </div>
            <div class="bar-chart">
              <div class="chart-grid">
                <div class="grid-line" v-for="i in 5" :key="i"></div>
              </div>
              <div class="bars-container">
                <div 
                  v-for="(item, index) in statusData" 
                  :key="index"
                  class="bar-wrapper"
                >
                  <div class="bar-column">
                    <div 
                      class="bar" 
                      :class="`bar-${index + 1}`"
                      :style="{ height: maxValue > 0 ? (item.value / maxValue * 100) + '%' : '0%' }"
                    >
                      <div class="bar-value">{{ item.value }}</div>
                    </div>
                  </div>
                  <div class="bar-label">{{ item.label }}</div>
                </div>
              </div>
              <div class="y-axis">
                <div class="y-label" v-for="i in 6" :key="i">
                  {{ maxValue > 0 ? Math.round(maxValue / 5 * (5 - i + 1)) : 0 }}
                </div>
              </div>
            </div>
          </div>

          <!-- Biểu đồ đường -->
          <div class="chart-card">
            <div class="chart-header">
              <h2 class="chart-title">Xu Hướng Theo Thời Gian</h2>
              <p class="chart-description">Số lượng cuộc gọi theo tuần</p>
            </div>
            <div class="line-chart">
              <div class="chart-legend">
                <div class="legend-item">
                  <span class="legend-dot dot-interested"></span>
                  <span>Đã gọi</span>
                </div>
                <div class="legend-item">
                  <span class="legend-dot dot-submitted"></span>
                  <span>Quan tâm</span>
                </div>
              </div>
              
              <div class="line-chart-container">
                <div class="chart-grid-horizontal">
                  <div class="grid-line-h" v-for="i in 5" :key="i"></div>
                </div>
                
                <svg class="line-svg" viewBox="0 0 600 300" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gradient-interested" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style="stop-color:#4f46e5;stop-opacity:0.3" />
                      <stop offset="100%" style="stop-color:#4f46e5;stop-opacity:0" />
                    </linearGradient>
                    <linearGradient id="gradient-submitted" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style="stop-color:#10b981;stop-opacity:0.3" />
                      <stop offset="100%" style="stop-color:#10b981;stop-opacity:0" />
                    </linearGradient>
                  </defs>
                  
                  <path 
                    :d="getAreaPath(xuHuong.daGoi)" 
                    fill="url(#gradient-interested)"
                    class="area-path"
                  />
                  
                  <path 
                    :d="getAreaPath(xuHuong.quanTam)" 
                    fill="url(#gradient-submitted)"
                    class="area-path"
                  />
                  
                  <path 
                    :d="getLinePath(xuHuong.daGoi)" 
                    stroke="#4f46e5"
                    stroke-width="3"
                    fill="none"
                    class="line-path line-interested"
                  />
                  
                  <path 
                    :d="getLinePath(xuHuong.quanTam)" 
                    stroke="#10b981"
                    stroke-width="3"
                    fill="none"
                    class="line-path line-submitted"
                  />
                </svg>
                
                <div class="data-points">
                  <div 
                    v-for="(value, index) in xuHuong.daGoi" 
                    :key="'dagoi-' + index"
                    class="data-point point-interested"
                    :style="{ 
                      left: xuHuong.daGoi.length > 1 ? (index / (xuHuong.daGoi.length - 1) * 100) + '%' : '50%',
                      bottom: maxTrendValue > 0 ? (value / maxTrendValue * 100) + '%' : '0%'
                    }"
                  >
                    <div class="point-tooltip">{{ value }}</div>
                  </div>
                  <div 
                    v-for="(value, index) in xuHuong.quanTam" 
                    :key="'quantam-' + index"
                    class="data-point point-submitted"
                    :style="{ 
                      left: xuHuong.quanTam.length > 1 ? (index / (xuHuong.quanTam.length - 1) * 100) + '%' : '50%',
                      bottom: maxTrendValue > 0 ? (value / maxTrendValue * 100) + '%' : '0%'
                    }"
                  >
                    <div class="point-tooltip">{{ value }}</div>
                  </div>
                </div>
                
                <div class="x-axis-labels">
                  <div 
                    v-for="(label, index) in xuHuong.labels" 
                    :key="index"
                    class="x-label"
                  >
                    {{ label }}
                  </div>
                </div>
                
                <div class="y-axis-labels">
                  <div class="y-label-line" v-for="i in 6" :key="i">
                    {{ maxTrendValue > 0 ? Math.round(maxTrendValue / 5 * (5 - i + 1)) : 0 }}
                  </div>
                </div>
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
  name: 'AdmissionStatistics',
  components: { Sidebar, Header, Footer },
  
  data() {
    return {
      selectedQuy: '1',
      loading: false,
      error: null,
      
      tongQuan: {
        tongLienHe: 0,
        khongBatMay: 0,
        saiSo: 0,
        henGoiLai: 0,
        quanTam: 0,
        khongQuanTam: 0,
        chuaGoi: 0,
      },
      xuHuong: {
        labels: [],
        daGoi: [],
        quanTam: [],
      },
      
      maxValue: 0,
      maxTrendValue: 0,
    };
  },
  
  computed: {
    statusData() {
      return [
        { label: 'Không bắt máy', value: this.tongQuan.khongBatMay },
        { label: 'Sai số', value: this.tongQuan.saiSo },
        { label: 'Hẹn gọi lại', value: this.tongQuan.henGoiLai },
        { label: 'Quan tâm', value: this.tongQuan.quanTam },
        { label: 'Không quan tâm', value: this.tongQuan.khongQuanTam },
        { label: 'Chưa gọi', value: this.tongQuan.chuaGoi }
      ];
    },
  },
  
  mounted() {
    this.loadData();
  },
  
  methods: {
    async loadData() {
      try {
        this.loading = true;
        this.error = null;

        if (!userState._id) {
          this.error = "Không tìm thấy thông tin cán bộ. Vui lòng đăng nhập lại.";
          return;
        }

        const url = `http://localhost:3000/api/admission/thong-ke/chi-tiet?canBoId=${userState._id}&quy=${this.selectedQuy}`;
        console.log("📡 Gọi API:", url);

        const res = await axios.get(url);
        console.log("📦 Dữ liệu nhận:", res.data);

        if (res.data.success) {
          this.tongQuan = res.data.data.tongQuan;
          this.xuHuong = res.data.data.xuHuong;
          
          // Tính giá trị max cho biểu đồ
          const statusValues = this.statusData.map(item => item.value);
          this.maxValue = statusValues.length > 0 ? Math.max(...statusValues, 1) : 1;
          
          const trendValues = [...this.xuHuong.daGoi, ...this.xuHuong.quanTam];
          this.maxTrendValue = trendValues.length > 0 ? Math.max(...trendValues, 1) : 1;

          console.log("✅ Tải dữ liệu thống kê thành công");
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
    
    getLinePath(data) {
      if (!data || data.length === 0 || this.maxTrendValue === 0) return '';
      
      const points = data.map((value, index) => {
        const x = data.length > 1 ? (index / (data.length - 1)) * 600 : 300;
        const y = 300 - (value / this.maxTrendValue * 280);
        return `${x},${y}`;
      });
      return 'M ' + points.join(' L ');
    },
    
    getAreaPath(data) {
      if (!data || data.length === 0 || this.maxTrendValue === 0) return '';
      
      const points = data.map((value, index) => {
        const x = data.length > 1 ? (index / (data.length - 1)) * 600 : 300;
        const y = 300 - (value / this.maxTrendValue * 280);
        return `${x},${y}`;
      });
      return `M 0,300 L ${points.join(' L ')} L 600,300 Z`;
    }
  }
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.page-wrapper {
  display: flex;
  min-height: 100vh;
}

.header-wrapper {
  margin-left: -2rem;
  margin-right: -2rem;
  margin-bottom: 2rem;
}

.dashboard {
  flex: 1;
  margin-left: 250px;  /* ← Đổi thành 250px */
  overflow-x: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0 2rem 2rem 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.header {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.header-content {
  flex: 1;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #64748b;
  font-size: 1rem;
}

.filter-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.filter-section label {
  font-weight: 600;
  color: #475569;
}

.month-select {
  padding: 0.75rem 1.25rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  color: #334155;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.month-select:hover {
  border-color: #667eea;
}

.month-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Summary Cards */
.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.card {
  background: white;
  border-radius: 1rem;
  padding: 1.75rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  animation: slideUp 0.6s ease forwards;
  opacity: 0;
}

.card:nth-child(1) { animation-delay: 0.1s; }
.card:nth-child(2) { animation-delay: 0.2s; }
.card:nth-child(3) { animation-delay: 0.3s; }

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.icon-total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.icon-interested {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.icon-pending {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.icon-total::before,
.icon-interested::before,
.icon-pending::before {
  content: '';
  position: absolute;
  width: 24px;
  height: 24px;
  background: white;
  border-radius: 4px;
}

.card-content {
  flex: 1;
}

.card-value {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
  margin-bottom: 0.5rem;
}

.card-label {
  font-size: 0.95rem;
  color: #64748b;
  font-weight: 500;
}

/* Charts Container */
.charts-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.chart-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  animation: fadeIn 0.8s ease forwards;
  opacity: 0;
}

.chart-card:nth-child(1) { animation-delay: 0.4s; }
.chart-card:nth-child(2) { animation-delay: 0.5s; }

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

.chart-header {
  margin-bottom: 2rem;
  border-bottom: 2px solid #f1f5f9;
  padding-bottom: 1rem;
}

.chart-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.chart-description {
  color: #64748b;
  font-size: 0.95rem;
}

/* Bar Chart */
.bar-chart {
  position: relative;
  height: 350px;
  padding: 1rem 0 3rem 3rem;
}

.chart-grid {
  position: absolute;
  top: 1rem;
  left: 3rem;
  right: 0;
  bottom: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.grid-line {
  height: 1px;
  background: #e2e8f0;
  width: 100%;
}

.bars-container {
  position: relative;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  gap: 1rem;
  padding: 1rem 0 3rem 0;
}

.bar-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bar-column {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar {
  width: 100%;
  max-width: 60px;
  border-radius: 0.5rem 0.5rem 0 0;
  position: relative;
  transition: all 0.3s ease;
  animation: growUp 1s ease forwards;
  transform-origin: bottom;
}

@keyframes growUp {
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
}

.bar-1 { background: linear-gradient(180deg, #ef4444 0%, #dc2626 100%); animation-delay: 0.1s; }
.bar-2 { background: linear-gradient(180deg, #f97316 0%, #ea580c 100%); animation-delay: 0.2s; }
.bar-3 { background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%); animation-delay: 0.3s; }
.bar-4 { background: linear-gradient(180deg, #10b981 0%, #059669 100%); animation-delay: 0.4s; }
.bar-5 { background: linear-gradient(180deg, #6366f1 0%, #4f46e5 100%); animation-delay: 0.5s; }
.bar-6 { background: linear-gradient(180deg, #8b5cf6 0%, #7c3aed 100%); animation-delay: 0.6s; }

.bar:hover {
  transform: scaleY(1.05);
  filter: brightness(1.1);
}

.bar-value {
  position: absolute;
  top: -2rem;
  left: 50%;
  transform: translateX(-50%);
  font-weight: 700;
  font-size: 1rem;
  color: #1e293b;
  background: white;
  padding: 0.25rem 0.75rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  white-space: nowrap;
}

.bar-label {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: #475569;
  font-weight: 500;
  text-align: center;
  line-height: 1.3;
  max-width: 80px;
}

.y-axis {
  position: absolute;
  left: 0;
  top: 1rem;
  bottom: 3rem;
  width: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.y-label {
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 500;
  text-align: right;
}

/* Line Chart */
.line-chart {
  position: relative;
}

.chart-legend {
  display: flex;
  gap: 2rem;
  margin-bottom: 1.5rem;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: #475569;
  font-weight: 500;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot-interested {
  background: #4f46e5;
}

.dot-submitted {
  background: #10b981;
}

.line-chart-container {
  position: relative;
  height: 350px;
  padding: 1rem 1rem 3rem 3rem;
}

.chart-grid-horizontal {
  position: absolute;
  top: 1rem;
  left: 3rem;
  right: 1rem;
  bottom: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.grid-line-h {
  height: 1px;
  background: #e2e8f0;
  width: 100%;
}

.line-svg {
  position: absolute;
  top: 1rem;
  left: 3rem;
  right: 1rem;
  bottom: 3rem;
  width: calc(100% - 4rem);
  height: calc(100% - 4rem);
}

.line-path {
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: drawLine 2s ease forwards;
}

.line-interested {
  animation-delay: 0.5s;
}

.line-submitted {
  animation-delay: 0.7s;
}

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}

.area-path {
  opacity: 0;
  animation: fadeInArea 1s ease forwards;
}

@keyframes fadeInArea {
  to {
    opacity: 1;
  }
}

.data-points {
  position: absolute;
  top: 1rem;
  left: 3rem;
  right: 1rem;
  bottom: 3rem;
}

.data-point {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 3px solid white;
  transform: translate(-50%, 50%);
  cursor: pointer;
  transition: all 0.3s ease;
  animation: popIn 0.5s ease forwards;
  opacity: 0;
  transform: translate(-50%, 50%) scale(0);
}

.data-point:nth-child(1) { animation-delay: 0.8s; }
.data-point:nth-child(2) { animation-delay: 0.9s; }
.data-point:nth-child(3) { animation-delay: 1s; }
.data-point:nth-child(4) { animation-delay: 1.1s; }
.data-point:nth-child(5) { animation-delay: 1.2s; }
.data-point:nth-child(6) { animation-delay: 1.3s; }
.data-point:nth-child(7) { animation-delay: 1.4s; }
.data-point:nth-child(8) { animation-delay: 1.5s; }
.data-point:nth-child(9) { animation-delay: 1.6s; }
.data-point:nth-child(10) { animation-delay: 1.7s; }
.data-point:nth-child(11) { animation-delay: 1.8s; }
.data-point:nth-child(12) { animation-delay: 1.9s; }

@keyframes popIn {
  to {
    opacity: 1;
    transform: translate(-50%, 50%) scale(1);
  }
}

.point-interested {
  background: #4f46e5;
  box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.4);
}

.point-submitted {
  background: #10b981;
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4);
}

.data-point:hover {
  transform: translate(-50%, 50%) scale(1.5);
  box-shadow: 0 0 0 8px rgba(79, 70, 229, 0.2);
}

.point-submitted:hover {
  box-shadow: 0 0 0 8px rgba(16, 185, 129, 0.2);
}

.point-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: #1e293b;
  color: white;
  padding: 0.4rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  margin-bottom: 0.5rem;
}

.point-tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 5px solid transparent;
  border-top-color: #1e293b;
}

.data-point:hover .point-tooltip {
  opacity: 1;
}

.x-axis-labels {
  position: absolute;
  bottom: 0;
  left: 3rem;
  right: 1rem;
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
}

.x-label {
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 500;
}

.y-axis-labels {
  position: absolute;
  left: 0;
  top: 1rem;
  bottom: 3rem;
  width: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.y-label-line {
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 500;
  text-align: right;
}

/* Loading & Error */
.spinner-border {
  animation-duration: 0.75s;
}

.alert {
  border-radius: 0.75rem;
  padding: 1.25rem;
  font-weight: 500;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard {
    padding: 1rem;
    margin-left: 0;  /* ← Thêm dòng này */
  }

  .header {
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
  }

  .title {
    font-size: 1.5rem;
  }

  .filter-section {
    width: 100%;
  }

  .month-select {
    width: 100%;
  }

  .charts-container {
    grid-template-columns: 1fr;
  }

  .summary-cards {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }

  .card {
    padding: 1.25rem;
    flex-direction: column;
    text-align: center;
  }

  .card-icon {
    width: 50px;
    height: 50px;
  }

  .card-value {
    font-size: 1.5rem;
  }

  .card-label {
    font-size: 0.85rem;
  }

  .bar-chart,
  .line-chart-container {
    height: 300px;
  }

  .chart-title {
    font-size: 1.25rem;
  }

  .bar-value {
    font-size: 0.85rem;
    padding: 0.2rem 0.5rem;
  }

  .bar-label {
    font-size: 0.75rem;
  }

  .y-label,
  .y-label-line,
  .x-label {
    font-size: 0.75rem;
  }

  .data-point {
    width: 10px;
    height: 10px;
    border-width: 2px;
  }

  .point-tooltip {
    font-size: 0.75rem;
    padding: 0.3rem 0.5rem;
  }

  .chart-legend {
    gap: 1rem;
  }

  .legend-item {
    font-size: 0.85rem;
  }

  .legend-dot {
    width: 10px;
    height: 10px;
  }
}

/* Tablet */
@media (max-width: 1024px) {
  .dashboard {
    padding: 1.5rem;
  }

  .charts-container {
    max-width: 100%;
  }

  .title {
    font-size: 1.75rem;
  }
}

/* Large screens */
@media (min-width: 1400px) {
  .charts-container {
    max-width: 1600px;
  }
}

/* Animation delays for data points (tiếp tục từ 12) */
.data-point:nth-child(13) { animation-delay: 2s; }
.data-point:nth-child(14) { animation-delay: 2.1s; }
.data-point:nth-child(15) { animation-delay: 2.2s; }
.data-point:nth-child(16) { animation-delay: 2.3s; }
.data-point:nth-child(17) { animation-delay: 2.4s; }
.data-point:nth-child(18) { animation-delay: 2.5s; }
.data-point:nth-child(19) { animation-delay: 2.6s; }
.data-point:nth-child(20) { animation-delay: 2.7s; }

/* Smooth transitions */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Print styles */
@media print {
  .dashboard {
    background: white !important;
    padding: 1rem;
  }

  .header-wrapper,
  .filter-section {
    display: none;
  }

  .card,
  .chart-card {
    break-inside: avoid;
    box-shadow: none;
    border: 1px solid #e2e8f0;
  }

  .charts-container {
    page-break-inside: avoid;
  }
}

/* Dark mode support (optional) */
@media (prefers-color-scheme: dark) {
  /* Có thể thêm dark mode styles nếu cần */
}

/* Accessibility improvements */
.card:focus-within,
.chart-card:focus-within {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}

button:focus-visible,
select:focus-visible {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Loading skeleton (optional) */
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.skeleton {
  animation: shimmer 2s infinite linear;
  background: linear-gradient(
    to right,
    #f0f0f0 0%,
    #e0e0e0 20%,
    #f0f0f0 40%,
    #f0f0f0 100%
  );
  background-size: 1000px 100%;
}

/* Utility classes */
.text-center {
  text-align: center;
}

.my-5 {
  margin-top: 3rem;
  margin-bottom: 3rem;
}

.mt-3 {
  margin-top: 1rem;
}

.text-white {
  color: white;
}

.text-light {
  color: #f8f9fa;
}

.mx-3 {
  margin-left: 1rem;
  margin-right: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: none;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
}

.btn-outline-danger {
  color: #dc2626;
  border: 1px solid #dc2626;
  background: transparent;
}

.btn-outline-danger:hover {
  background: #dc2626;
  color: white;
}

.ms-3 {
  margin-left: 1rem;
}

.me-2 {
  margin-right: 0.5rem;
}

.bi {
  display: inline-block;
  vertical-align: middle;
}
</style>