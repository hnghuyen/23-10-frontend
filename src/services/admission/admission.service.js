import { apiService } from '../api.service';

export const admissionService = {
  async createAdmissionCounselor(data) {
    return apiService.post('admission/createAdmissionCounselor', data);
  },

  async getAllAdmissionCounselor(data) {
    return apiService.get('admission/getAllAdmissionCounselor', data);
  },

  async deleteAdmissionCounselor(id) {
    return apiService.delete(`admission/deleteAdmissionCounselor/${id}`);
  },

  async getAllInfoAdmissions() {
    return apiService.get(`admission/getAllInfoAdmissions`);
  },

  // ============ THỐNG KÊ ============
  async getStatistics() {
    return apiService.get('admission/getStatistics');
  },

  async getRegistrationStats() {
    return apiService.get('admission/getRegistrationStats');
  },

  // ============ TRƯỜNG THPT & TỈNH ============
  async getTruongTHPT() {
    return apiService.get('admission/getTruongTHPT');
  },

  async getDanhSachTinh() {
    return apiService.get('admission/getDanhSachTinh');
  },

  // ============ CÁN BỘ TUYỂN SINH ============
  async getCanBoTuyenSinh() {
    return apiService.get('admission/getCanBoTuyenSinh');
  },

  // ============ PHÂN ĐOẠN ============
  async phanDoanTuDong(data) {
    return apiService.post('admission/phanDoanTuDong', data);
  },

  async getDanhSachDoan(dotTuyenSinhId = null) {
    const params = dotTuyenSinhId ? { dotTuyenSinhId } : {};
    return apiService.post('admission/getDanhSachDoan', {}, { params });
  },

  async getChiTietDoan(doanId) {
    return apiService.get(`admission/getChiTietDoan/${doanId}`);
  },

  async xoaDoan(doanId) {
    return apiService.delete(`admission/xoaDoan/${doanId}`);
  },

  // ============ PHÂN CÔNG ============
  async phanCongCanBo(data) {
    return apiService.post('admission/phanCongCanBo', data);
  },

  // ============ ĐỢT TUYỂN SINH ============
  async getDotTuyenSinh() {
    return apiService.get('admission/getDotTuyenSinh');
  },

  async createDotTuyenSinh(data) {
    return apiService.post('admission/createDotTuyenSinh', data);
  },

  async updateDotTuyenSinh(id, data) {
    return apiService.put(`admission/updateDotTuyenSinh/${id}`, data);
  },

  async deleteDotTuyenSinh(id) {
    return apiService.delete(`admission/deleteDotTuyenSinh/${id}`);
  },

  async getDotTuyenSinhHienTai() {
    return apiService.get('admission/getDotTuyenSinhHienTai');
  },

};
