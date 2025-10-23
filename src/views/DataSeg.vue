<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h2 class="mb-4 fw-bold title-main">PHÂN ĐOẠN DỮ LIỆU TUYỂN SINH</h2>
          <button class="btn btn-info" @click="showModalQuanLyDot = true">
            <i class="fa-solid fa-gear me-2"></i>Quản lý đợt tuyển sinh
          </button>
        </div>

        <!-- Thống kê -->
        <div class="row mb-4">
          <div class="col-md-3">
            <div class="stat-card stat-card-blue">
              <div class="stat-number">{{ tongHocSinh }}</div>
              <div class="stat-label">Tổng học sinh</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-card-green">
              <div class="stat-number">{{ hocSinhChuaPhanCong }}</div>
              <div class="stat-label">Chưa phân công</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-card-orange">
              <div class="stat-number">{{ hocSinhDaPhanCong }}</div>
              <div class="stat-label">Đã phân công</div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-card-purple">
              <div class="stat-number">{{ tongCanBo }}</div>
              <div class="stat-label">Cán bộ tuyển sinh</div>
            </div>
          </div>
        </div>

        <!-- Card Phân đoạn tự động -->
        <div class="card mb-4">
          <div class="card-header bg-primary text-white fw-bold">
            <i class="fa-solid fa-scissors me-2"></i>Phân đoạn tự động
          </div>
          <div class="card-body">
            <div class="row mb-3">
              <div class="col-md-2">
                <label class="form-label fw-bold">
                  <i class="fa-solid fa-calendar-days me-1"></i>Chọn đợt:
                </label>
                <select class="form-select" v-model="selectedDotPhanDoan">
                  <option value="">-- Chọn đợt --</option>
                  <option
                    v-for="dot in danhSachDotTuyenSinh"
                    :key="dot.id"
                    :value="dot.id"
                  >
                    Đợt {{ dot.dotSo }} - {{ dot.tenDot }}
                  </option>
                </select>
              </div>

              <div class="col-md-2">
                <label class="form-label fw-bold">
                  <i class="fa-solid fa-map-location-dot me-1"></i>Chọn tỉnh:
                </label>
                <select class="form-select" v-model="selectedTinh">
                  <option value="">-- Tất cả tỉnh --</option>
                  <option
                    v-for="(tinh, index) in danhSachTinh"
                    :key="index"
                    :value="tinh"
                  >
                    {{ tinh }}
                  </option>
                </select>
              </div>

              <div class="col-md-3">
                <label class="form-label fw-bold">
                  <i class="fa-solid fa-school me-1"></i>Chọn trường THPT:
                </label>
                <select class="form-select" v-model="selectedTruong">
                  <option value="">-- Tất cả trường --</option>
                  <option
                    v-for="truong in danhSachTruongHienThi"
                    :key="truong.id"
                    :value="truong.id"
                  >
                    {{ truong.tenTruong }}
                  </option>
                </select>
              </div>

              <div class="col-md-2">
                <label class="form-label fw-bold">
                  <i class="fa-solid fa-users me-1"></i>Số học sinh/đoạn:
                </label>
                <input
                  type="number"
                  class="form-control"
                  v-model="soHocSinhMoiDoan"
                  min="1"
                  max="100"
                />
              </div>

              <div class="col-md-1">
                <label class="form-label fw-bold">Số đoạn:</label>
                <input
                  type="number"
                  class="form-control"
                  v-model="soDoan"
                  min="1"
                  readonly
                />
              </div>

              <div class="col-md-2 d-flex align-items-end">
                <button class="btn btn-success w-100" @click="phanDoanTuDong">
                  <i class="fa-solid fa-scissors me-1"></i>Phân đoạn
                </button>
              </div>
            </div>

            <div class="alert alert-info mb-0">
              <i class="fa-solid fa-circle-info me-2"></i>
              <strong>Hướng dẫn:</strong> Chọn đợt tuyển sinh, điều kiện lọc và
              số học sinh mỗi đoạn. Hệ thống sẽ tự động loại bỏ học sinh đã tư
              vấn xong hoặc đã phân công trong đợt này.
            </div>
          </div>
        </div>

        <!-- Card Phân công cán bộ -->
        <div class="card mb-4">
          <div class="card-header bg-success text-white fw-bold">
            <i class="fa-solid fa-user-plus me-2"></i>Phân công cán bộ tuyển sinh
          </div>
          <div class="card-body">
            <div class="row mb-3">
              <div class="col-md-4">
                <label class="form-label fw-bold">Chọn đoạn dữ liệu:</label>
                <select class="form-select" v-model="selectedDoanPhanCong">
                  <option value="">-- Chọn đoạn --</option>
                  <option
                    v-for="doan in danhSachDoan.filter((d) => !d.canBoPhuTrach)"
                    :key="doan.id"
                    :value="doan.id"
                  >
                    {{ doan.maDoan }} - {{ doan.tenTruong }} ({{
                      doan.soHocSinh
                    }}
                    học sinh)
                  </option>
                </select>
              </div>

              <div class="col-md-4">
                <label class="form-label fw-bold"
                  >Chọn cán bộ tuyển sinh:</label
                >
                <select class="form-select" v-model="selectedCanBo">
                  <option value="">-- Chọn cán bộ --</option>
                  <option
                    v-for="canbo in danhSachCanBo"
                    :key="canbo.id"
                    :value="canbo.id"
                  >
                    {{ canbo.hoTen }} ({{ canbo.soHocSinhDangPhuTrach }}/{{
                      canbo.soHocSinhToiDa
                    }})
                  </option>
                </select>
              </div>

              <div class="col-md-4 d-flex align-items-end">
                <button class="btn btn-primary w-100" @click="phanCongCanBo">
                  <i class="fa-solid fa-user-check me-1"></i>Phân công
                </button>
              </div>
            </div>

            <div class="alert alert-warning mb-0">
              <i class="fa-solid fa-triangle-exclamation me-2"></i>
              <strong>Lưu ý:</strong> Mỗi cán bộ có giới hạn số lượng học sinh
              có thể phụ trách.
            </div>
          </div>
        </div>

        <!-- Card Danh sách đoạn -->
        <div class="card">
          <div
            class="card-header fw-bold d-flex justify-content-between align-items-center"
          >
            <span>
              <i class="fa-solid fa-list me-2"></i>Danh sách các đoạn dữ liệu
            </span>
            <span class="badge bg-primary">{{ filteredDoan.length }} đoạn</span>
          </div>
          <div class="card-body">
            <div class="d-flex justify-content-between mb-3">
              <div class="d-flex align-items-center">
                <span class="me-2">Hiển thị</span>
                <select
                  class="form-select d-inline-block mx-1 show-line"
                  v-model="itemsPerPage"
                >
                  <option :value="5">5</option>
                  <option :value="10">10</option>
                  <option :value="25">25</option>
                  <option :value="50">50</option>
                </select>
                <span class="ms-2">dòng</span>
              </div>

              <div class="d-flex gap-2">
                <select
                  class="form-select filter-dot-select"
                  v-model="filterDotTuyenSinh"
                >
                  <option value="">-- Tất cả đợt --</option>
                  <option
                    v-for="dot in danhSachDotTuyenSinh"
                    :key="dot.id"
                    :value="dot.dotSo"
                  >
                    Đợt {{ dot.dotSo }} - {{ dot.tenDot }}
                  </option>
                </select>

                <input
                  type="text"
                  class="form-control"
                  placeholder="Tìm kiếm..."
                  v-model="searchQuery"
                  style="width: 250px"
                />
              </div>
            </div>

            <div class="table-responsive">
              <table
                class="table table-bordered table-hover text-center align-middle"
              >
                <thead class="table-light">
                  <tr>
                    <th width="5%">STT</th>
                    <th width="10%">Mã đoạn</th>
                    <th width="8%">Đợt</th>
                    <th width="18%">Trường THPT</th>
                    <th width="10%">Trình độ</th>
                    <th width="8%">Số HS</th>
                    <th width="18%">Cán bộ phụ trách</th>
                    <th width="10%">Trạng thái</th>
                    <th width="13%">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(doan, index) in paginatedDoan" :key="doan.id">
                    <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                    <td>
                      <strong class="text-primary">{{ doan.maDoan }}</strong>
                    </td>
                    <td>
                      <span class="badge bg-secondary">{{
                        doan.dotTuyenSinh
                      }}</span>
                    </td>
                    <td class="text-start">{{ doan.tenTruong }}</td>
                    <td>{{ doan.trinhDo }}</td>
                    <td>
                      <span class="badge bg-info">{{ doan.soHocSinh }}</span>
                    </td>
                    <td class="text-start">
                      <span v-if="doan.canBoPhuTrach" class="text-success">
                        <i class="fa-solid fa-user-check me-1"></i
                        >{{ doan.canBoPhuTrach }}
                      </span>
                      <span v-else class="text-danger">
                        <i class="fa-solid fa-user-xmark me-1"></i>Chưa phân công
                      </span>
                    </td>
                    <td>
                      <span v-if="doan.canBoPhuTrach" class="badge bg-success"
                        >Đã phân công</span
                      >
                      <span v-else class="badge bg-warning text-dark"
                        >Chờ phân công</span
                      >
                    </td>
                    <td>
                      <button
                        class="btn btn-sm btn-primary me-1"
                        @click="xemChiTietDoan(doan)"
                        title="Xem chi tiết"
                      >
                        <i class="fa-solid fa-eye"></i>
                      </button>
                      <button
                        class="btn btn-sm btn-danger"
                        @click="xoaDoan(doan.id)"
                        title="Xóa"
                      >
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                  <tr v-if="paginatedDoan.length === 0">
                    <td colspan="9" class="text-center text-muted py-4">
                      <i class="fa-solid fa-inbox fa-3x mb-2"></i>
                      <p class="mt-2">Chưa có đoạn dữ liệu nào</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="d-flex justify-content-between align-items-center mt-3">
              <div>
                Hiển thị {{ startIndex + 1 }} đến {{ endIndex }} trong tổng số
                {{ filteredDoan.length }} đoạn
              </div>
              <nav>
                <ul class="pagination mb-0">
                  <li
                    class="page-item"
                    :class="{ disabled: currentPage === 1 }"
                  >
                    <a
                      class="page-link"
                      @click="currentPage--"
                      href="javascript:void(0)"
                      >Trước</a
                    >
                  </li>
                  <li
                    class="page-item"
                    v-for="page in totalPages"
                    :key="page"
                    :class="{ active: currentPage === page }"
                  >
                    <a
                      class="page-link"
                      @click="currentPage = page"
                      href="javascript:void(0)"
                      >{{ page }}</a
                    >
                  </li>
                  <li
                    class="page-item"
                    :class="{ disabled: currentPage === totalPages }"
                  >
                    <a
                      class="page-link"
                      @click="currentPage++"
                      href="javascript:void(0)"
                      >Sau</a
                    >
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <!-- Modal Chi tiết đoạn -->
        <div v-if="showModalChiTiet" class="modal-overlay" @click="closeModal">
          <div class="modal-content" @click.stop>
            <div class="modal-header">
              <h5 class="modal-title">
                <i class="fa-solid fa-circle-info me-2"></i>Chi tiết đoạn
                {{ selectedDoanDetail?.maDoan }}
              </h5>
              <button class="btn-close-modal" @click="closeModal">
                &times;
              </button>
            </div>
            <div class="modal-body">
              <div class="row mb-3">
                <div class="col-md-6">
                  <strong>Mã đoạn:</strong> {{ selectedDoanDetail?.maDoan }}
                </div>
                <div class="col-md-6">
                  <strong>Đợt:</strong> {{ selectedDoanDetail?.dotTuyenSinh }}
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-md-6">
                  <strong>Trường:</strong> {{ selectedDoanDetail?.tenTruong }}
                </div>
                <div class="col-md-6">
                  <strong>Trình độ:</strong> {{ selectedDoanDetail?.trinhDo }}
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-md-6">
                  <strong>Số học sinh:</strong>
                  {{ selectedDoanDetail?.soHocSinh }}
                </div>
                <div class="col-md-6">
                  <strong>Trạng thái:</strong>
                  <span
                    :class="{
                      'badge bg-success': selectedDoanDetail?.canBoPhuTrach,
                      'badge bg-warning text-dark':
                        !selectedDoanDetail?.canBoPhuTrach,
                    }"
                  >
                    {{
                      selectedDoanDetail?.canBoPhuTrach
                        ? 'Đã phân công'
                        : 'Chờ phân công'
                    }}
                  </span>
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-md-12">
                  <strong>Cán bộ phụ trách:</strong>
                  <span
                    v-if="selectedDoanDetail?.canBoPhuTrach"
                    class="text-success ms-2"
                  >
                    <i class="fa-solid fa-user-check me-1"></i
                    >{{ selectedDoanDetail?.canBoPhuTrach.hoTen }}
                  </span>
                  <span v-else class="text-danger ms-2"
                    ><i class="fa-solid fa-user-xmark me-1"></i>Chưa phân
                    công</span
                  >
                </div>
              </div>

              <hr />
              <h6 class="mb-3">
                <strong
                  ><i class="fa-solid fa-users me-2"></i>Danh sách học sinh
                  trong đoạn:</strong
                >
              </h6>
              <div
                class="table-responsive"
                style="max-height: 400px; overflow-y: auto"
              >
                <table class="table table-bordered table-sm">
                  <thead class="table-light sticky-header">
                    <tr>
                      <th width="5%">STT</th>
                      <th width="25%">Họ tên</th>
                      <th width="20%">Số điện thoại</th>
                      <th width="30%">Email</th>
                      <th width="20%">Trình độ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="(hs, idx) in selectedDoanDetail?.danhSachHocSinh"
                      :key="idx"
                    >
                      <td>{{ idx + 1 }}</td>
                      <td>{{ hs.hoTen }}</td>
                      <td>{{ hs.soDienThoai }}</td>
                      <td>{{ hs.email }}</td>
                      <td>{{ hs.trinhDo }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="closeModal">
                <i class="fa-solid fa-xmark me-1"></i>Đóng
              </button>
            </div>
          </div>
        </div>

        <!-- Modal Quản lý đợt tuyển sinh -->
        <div
          v-if="showModalQuanLyDot"
          class="modal-overlay"
          @click="closeModalQuanLyDot"
        >
          <div class="modal-content modal-lg" @click.stop>
            <div class="modal-header">
              <h5 class="modal-title">
                <i class="fa-solid fa-calendar-days me-2"></i>Quản lý đợt tuyển
                sinh
              </h5>
              <button class="btn-close-modal" @click="closeModalQuanLyDot">
                &times;
              </button>
            </div>
            <div class="modal-body">
              <!-- Form thêm/sửa đợt -->
              <div class="card mb-3">
                <div class="card-header bg-primary text-white">
                  <strong>
                    <i class="fa-solid fa-plus me-2"></i
                    >{{ isEditingDot ? 'Cập nhật' : 'Thêm mới' }} đợt tuyển sinh
                  </strong>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label class="form-label fw-bold">Đợt số:</label>
                      <input
                        type="number"
                        class="form-control"
                        v-model="formDot.dotSo"
                        min="1"
                        max="10"
                        :disabled="isEditingDot"
                      />
                    </div>
                    <div class="col-md-6 mb-3">
                      <label class="form-label fw-bold">Tên đợt:</label>
                      <input
                        type="text"
                        class="form-control"
                        v-model="formDot.tenDot"
                        placeholder="VD: Tuyển sinh đầu năm"
                      />
                    </div>
                    <div class="col-md-6 mb-3">
                      <label class="form-label fw-bold"
                        >Thời gian bắt đầu:</label
                      >
                      <input
                        type="date"
                        class="form-control"
                        v-model="formDot.thoiGianBatDau"
                      />
                    </div>
                    <div class="col-md-6 mb-3">
                      <label class="form-label fw-bold"
                        >Thời gian kết thúc:</label
                      >
                      <input
                        type="date"
                        class="form-control"
                        v-model="formDot.thoiGianKetThuc"
                      />
                    </div>
                    <div class="col-md-6 mb-3" v-if="isEditingDot">
                      <label class="form-label fw-bold">Trạng thái:</label>
                      <select class="form-select" v-model="formDot.trangThai">
                        <option value="Chưa bắt đầu">Chưa bắt đầu</option>
                        <option value="Đang diễn ra">Đang diễn ra</option>
                        <option value="Đã kết thúc">Đã kết thúc</option>
                      </select>
                    </div>
                  </div>
                  <div class="text-end">
                    <button
                      v-if="isEditingDot"
                      class="btn btn-secondary me-2"
                      @click="resetFormDot"
                    >
                      <i class="fa-solid fa-xmark me-1"></i>Hủy
                    </button>
                    <button
                      class="btn btn-success"
                      @click="isEditingDot ? updateDotTuyenSinh() : createDotTuyenSinh()"
                    >
                      <i
                        :class="
                          isEditingDot
                            ? 'fa-solid fa-floppy-disk'
                            : 'fa-solid fa-plus'
                        "
                        class="me-1"
                      ></i>
                      {{ isEditingDot ? 'Cập nhật' : 'Thêm mới' }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Danh sách đợt -->
              <div class="card">
                <div class="card-header bg-info text-white">
                  <strong
                    ><i class="fa-solid fa-list me-2"></i>Danh sách đợt tuyển
                    sinh</strong
                  >
                </div>
                <div class="card-body">
                  <div class="table-responsive">
                    <table class="table table-bordered table-hover">
                      <thead class="table-light">
                        <tr>
                          <th width="10%">Đợt</th>
                          <th width="25%">Tên đợt</th>
                          <th width="18%">Bắt đầu</th>
                          <th width="18%">Kết thúc</th>
                          <th width="15%">Trạng thái</th>
                          <th width="14%">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="dot in danhSachDotTuyenSinh"
                          :key="dot.id"
                        >
                          <td class="text-center">
                            <strong>Đợt {{ dot.dotSo }}</strong>
                          </td>
                          <td>{{ dot.tenDot }}</td>
                          <td>
                            {{
                              dot.thoiGianBatDau
                                ? formatDate(dot.thoiGianBatDau)
                                : '-'
                            }}
                          </td>
                          <td>
                            {{
                              dot.thoiGianKetThuc
                                ? formatDate(dot.thoiGianKetThuc)
                                : '-'
                            }}
                          </td>
                          <td>
                            <span
                              :class="{
                                'badge bg-success':
                                  dot.trangThai === 'Đang diễn ra',
                                'badge bg-secondary':
                                  dot.trangThai === 'Chưa bắt đầu',
                                'badge bg-danger':
                                  dot.trangThai === 'Đã kết thúc',
                              }"
                            >
                              {{ dot.trangThai }}
                            </span>
                          </td>
                          <td class="text-center">
                            <button
                              class="btn btn-sm btn-warning me-1"
                              @click="editDotTuyenSinh(dot)"
                              title="Chỉnh sửa"
                            >
                              <i class="fa-solid fa-pen"></i>
                            </button>
                            <button
                              class="btn btn-sm btn-danger"
                              @click="deleteDotTuyenSinh(dot.id)"
                              title="Xóa"
                            >
                              <i class="fa-solid fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                        <tr v-if="danhSachDotTuyenSinh.length === 0">
                          <td colspan="6" class="text-center text-muted py-4">
                            <i class="fa-solid fa-inbox fa-2x mb-2"></i>
                            <p class="mt-2">Chưa có đợt tuyển sinh nào</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="closeModalQuanLyDot">
                <i class="fa-solid fa-xmark me-1"></i>Đóng
              </button>
            </div>
          </div>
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
import { userState } from '../assets/js/userState';

export default {
  name: 'DataSegmentation',
  components: { Sidebar, Header, Footer },
  data() {
    return {
      // Danh sách
      danhSachTruong: [],
      danhSachCanBo: [],
      danhSachDoan: [],
      danhSachDotTuyenSinh: [],

      // Form phân đoạn
      selectedTruong: '',
      selectedTinh: '',
      selectedTrinhDo: '',
      selectedDotPhanDoan: '',
      soHocSinhMoiDoan: 30,
      soDoan: 0,

      // Form phân công
      selectedDoanPhanCong: '',
      selectedCanBo: '',

      // Pagination & Filter
      searchQuery: '',
      filterDotTuyenSinh: '',
      itemsPerPage: 10,
      currentPage: 1,

      // Thống kê
      tongHocSinh: 0,
      hocSinhChuaPhanCong: 0,
      hocSinhDaPhanCong: 0,
      tongCanBo: 0,

      // Modal
      showModalChiTiet: false,
      selectedDoanDetail: null,
      showModalQuanLyDot: false,

      // Form đợt tuyển sinh
      formDot: {
        dotSo: '',
        tenDot: '',
        thoiGianBatDau: '',
        thoiGianKetThuc: '',
        trangThai: 'Chưa bắt đầu',
      },
      isEditingDot: false,
      editingDotId: null,
    };
  },
  computed: {
    // Lọc đoạn theo search và đợt
    filteredDoan() {
      let filtered = this.danhSachDoan;

      // Lọc theo search query
      if (this.searchQuery) {
        filtered = filtered.filter(
          (d) =>
            d.maDoan.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            d.tenTruong.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }

      // Lọc theo đợt tuyển sinh
      if (this.filterDotTuyenSinh) {
        filtered = filtered.filter(
          (d) => d.dotSo === this.filterDotTuyenSinh
        );
      }

      return filtered;
    },

    totalPages() {
      return Math.ceil(this.filteredDoan.length / this.itemsPerPage);
    },

    paginatedDoan() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredDoan.slice(start, end);
    },

    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage;
    },

    endIndex() {
      return Math.min(
        this.startIndex + this.itemsPerPage,
        this.filteredDoan.length
      );
    },

    danhSachTinh() {
      const tinhs = this.danhSachTruong.map((t) => t.tinh).filter(Boolean);
      return [...new Set(tinhs)].sort();
    },

    danhSachTruongHienThi() {
      if (!this.selectedTinh) {
        return this.danhSachTruong;
      }
      return this.danhSachTruong.filter((t) => t.tinh === this.selectedTinh);
    },
  },
  watch: {
    soHocSinhMoiDoan() {
      this.tinhSoDoan();
    },

    hocSinhChuaPhanCong() {
      this.tinhSoDoan();
    },

    selectedTinh(newVal) {
      this.selectedTruong = '';
      this.tinhSoDoan();
    },

    selectedTruong(newVal) {
      if (newVal) {
        const truong = this.danhSachTruong.find((t) => t.id === newVal);
        if (truong && truong.tinh) {
          this.selectedTinh = truong.tinh;
        }
      }
      this.tinhSoDoan();
    },

    filterDotTuyenSinh() {
      this.currentPage = 1;
    },

    searchQuery() {
      this.currentPage = 1;
    },
  },
  methods: {
    // ============ LOAD DATA ============
    async loadStatistics() {
      try {
        const stats = await admissionService.getStatistics();
        this.tongHocSinh = stats.tongHocSinh;
        this.hocSinhChuaPhanCong = stats.hocSinhChuaPhanCong;
        this.hocSinhDaPhanCong = stats.hocSinhDaPhanCong;
        this.tongCanBo = stats.tongCanBo;
      } catch (error) {
        console.error('❌ Lỗi khi load thống kê:', error);
        alert('Không thể tải thống kê!');
      }
    },

    async loadTruongTHPT() {
      try {
        const truongs = await admissionService.getTruongTHPT();
        this.danhSachTruong = truongs;
      } catch (error) {
        console.error('❌ Lỗi khi load trường THPT:', error);
        alert('Không thể tải danh sách trường THPT!');
      }
    },

    async loadCanBoTuyenSinh() {
      try {
        const canbos = await admissionService.getCanBoTuyenSinh();
        this.danhSachCanBo = canbos;
      } catch (error) {
        console.error('❌ Lỗi khi load cán bộ tuyển sinh:', error);
        alert('Không thể tải danh sách cán bộ tuyển sinh!');
      }
    },

    async loadDanhSachDoan() {
      try {
        const doans = await admissionService.getDanhSachDoan();
        this.danhSachDoan = doans;
      } catch (error) {
        console.error('❌ Lỗi khi load danh sách đoạn:', error);
        alert('Không thể tải danh sách đoạn dữ liệu!');
      }
    },

    async loadDotTuyenSinh() {
      try {
        const dots = await admissionService.getDotTuyenSinh();
        this.danhSachDotTuyenSinh = dots;
      } catch (error) {
        console.error('❌ Lỗi khi load đợt tuyển sinh:', error);
        alert('Không thể tải danh sách đợt tuyển sinh!');
      }
    },

    // ============ PHÂN ĐOẠN ============
    tinhSoDoan() {
      if (this.soHocSinhMoiDoan > 0) {
        this.soDoan = Math.ceil(
          this.hocSinhChuaPhanCong / this.soHocSinhMoiDoan
        );
      }
    },

    async phanDoanTuDong() {
      try {
        if (!this.selectedDotPhanDoan) {
          alert('Vui lòng chọn đợt tuyển sinh!');
          return;
        }

        if (!this.soHocSinhMoiDoan || this.soHocSinhMoiDoan <= 0) {
          alert('Vui lòng nhập số học sinh mỗi đoạn hợp lệ!');
          return;
        }

        const data = {
          selectedTruong: this.selectedTruong || null,
          selectedTinh: this.selectedTinh || null,
          selectedTrinhDo: this.selectedTrinhDo || null,
          soHocSinhMoiDoan: parseInt(this.soHocSinhMoiDoan),
          dotTuyenSinhId: this.selectedDotPhanDoan,
        };

        const result = await admissionService.phanDoanTuDong(data);

        alert(`Phân đoạn thành công! Đã tạo ${result.length} đoạn dữ liệu.`);

        await this.loadDanhSachDoan();
        await this.loadStatistics();

        this.selectedTruong = '';
        this.selectedTinh = '';
        this.selectedTrinhDo = '';
        this.soHocSinhMoiDoan = 30;
      } catch (error) {
        console.error('❌ Lỗi khi phân đoạn tự động:', error);
        alert(
          error.response?.data || error.message || 'Phân đoạn tự động thất bại!'
        );
      }
    },

    // ============ PHÂN CÔNG CÁN BỘ ============
    async phanCongCanBo() {
      try {
        if (!this.selectedDoanPhanCong || !this.selectedCanBo) {
          alert('Vui lòng chọn đủ đoạn dữ liệu và cán bộ!');
          return;
        }

        const nguoiPhanCongId = userState._id;

        if (!nguoiPhanCongId) {
          alert('Không xác định được người phân công. Vui lòng đăng nhập lại!');
          return;
        }

        const data = {
          doanId: this.selectedDoanPhanCong,
          canBoId: this.selectedCanBo,
          nguoiPhanCongId: nguoiPhanCongId,
        };

        const result = await admissionService.phanCongCanBo(data);

        alert(
          `Phân công thành công!\nĐoạn: ${result.maDoan}\nCán bộ: ${result.canBoPhuTrach}`
        );

        await this.loadDanhSachDoan();
        await this.loadCanBoTuyenSinh();
        await this.loadStatistics();

        this.selectedDoanPhanCong = '';
        this.selectedCanBo = '';
      } catch (error) {
        console.error('❌ Lỗi khi phân công cán bộ:', error);
        alert(
          error.response?.data || error.message || 'Phân công cán bộ thất bại!'
        );
      }
    },

    // ============ XEM CHI TIẾT ĐOẠN ============
    async xemChiTietDoan(doan) {
      try {
        const detail = await admissionService.getChiTietDoan(doan.id);
        this.selectedDoanDetail = detail;
        this.showModalChiTiet = true;
      } catch (error) {
        console.error('❌ Lỗi khi xem chi tiết đoạn:', error);
        alert('Không thể tải chi tiết đoạn dữ liệu!');
      }
    },

    // ============ XÓA ĐOẠN ============
    async xoaDoan(id) {
      try {
        if (
          !confirm(
            'Bạn có chắc chắn muốn xóa đoạn này?\nNếu đoạn đã phân công, cán bộ sẽ được giải phóng quota.'
          )
        ) {
          return;
        }

        await admissionService.xoaDoan(id);

        alert('Đã xóa đoạn dữ liệu thành công!');

        await this.loadDanhSachDoan();
        await this.loadCanBoTuyenSinh();
        await this.loadStatistics();
      } catch (error) {
        console.error('❌ Lỗi khi xóa đoạn:', error);
        alert(
          error.response?.data || error.message || 'Xóa đoạn dữ liệu thất bại!'
        );
      }
    },

    // ============ QUẢN LÝ ĐỢT TUYỂN SINH ============
    async createDotTuyenSinh() {
      try {
        if (!this.formDot.dotSo || !this.formDot.tenDot) {
          alert('Vui lòng nhập đầy đủ thông tin đợt tuyển sinh!');
          return;
        }

        const data = {
          dotSo: parseInt(this.formDot.dotSo),
          tenDot: this.formDot.tenDot,
          thoiGianBatDau: this.formDot.thoiGianBatDau || null,
          thoiGianKetThuc: this.formDot.thoiGianKetThuc || null,
        };

        await admissionService.createDotTuyenSinh(data);

        alert('Tạo đợt tuyển sinh thành công!');

        await this.loadDotTuyenSinh();
        this.resetFormDot();
      } catch (error) {
        console.error('❌ Lỗi khi tạo đợt tuyển sinh:', error);
        alert(
          error.response?.data || error.message || 'Tạo đợt tuyển sinh thất bại!'
        );
      }
    },

    editDotTuyenSinh(dot) {
      this.isEditingDot = true;
      this.editingDotId = dot.id;
      this.formDot.dotSo = dot.dotSo;
      this.formDot.tenDot = dot.tenDot;
      this.formDot.thoiGianBatDau = dot.thoiGianBatDau
        ? dot.thoiGianBatDau.split('T')[0]
        : '';
      this.formDot.thoiGianKetThuc = dot.thoiGianKetThuc
        ? dot.thoiGianKetThuc.split('T')[0]
        : '';
      this.formDot.trangThai = dot.trangThai;
    },

    async updateDotTuyenSinh() {
      try {
        if (!this.formDot.tenDot) {
          alert('Vui lòng nhập tên đợt!');
          return;
        }

        const data = {
          tenDot: this.formDot.tenDot,
          thoiGianBatDau: this.formDot.thoiGianBatDau || null,
          thoiGianKetThuc: this.formDot.thoiGianKetThuc || null,
          trangThai: this.formDot.trangThai,
        };

        await admissionService.updateDotTuyenSinh(this.editingDotId, data);

        alert('Cập nhật đợt tuyển sinh thành công!');

        await this.loadDotTuyenSinh();
        this.resetFormDot();
      } catch (error) {
        console.error('❌ Lỗi khi cập nhật đợt tuyển sinh:', error);
        alert(
          error.response?.data ||
            error.message ||
            'Cập nhật đợt tuyển sinh thất bại!'
        );
      }
    },

    async deleteDotTuyenSinh(id) {
      try {
        if (
          !confirm(
            'Bạn có chắc chắn muốn xóa đợt này?\nLưu ý: Không thể xóa nếu đã có đoạn dữ liệu liên kết!'
          )
        ) {
          return;
        }

        await admissionService.deleteDotTuyenSinh(id);

        alert('Xóa đợt tuyển sinh thành công!');

        await this.loadDotTuyenSinh();
      } catch (error) {
        console.error('❌ Lỗi khi xóa đợt tuyển sinh:', error);
        alert(
          error.response?.data || error.message || 'Xóa đợt tuyển sinh thất bại!'
        );
      }
    },

    resetFormDot() {
      this.formDot = {
        dotSo: '',
        tenDot: '',
        thoiGianBatDau: '',
        thoiGianKetThuc: '',
        trangThai: 'Chưa bắt đầu',
      };
      this.isEditingDot = false;
      this.editingDotId = null;
    },

    // ============ MODAL ============
    closeModal() {
      this.showModalChiTiet = false;
      this.selectedDoanDetail = null;
    },

    closeModalQuanLyDot() {
      this.showModalQuanLyDot = false;
      this.resetFormDot();
    },

    // ============ UTILITIES ============
    formatDate(dateString) {
      if (!dateString) return '-';
      const date = new Date(dateString);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    },
  },

  async mounted() {
    await this.loadStatistics();
    await this.loadTruongTHPT();
    await this.loadCanBoTuyenSinh();
    await this.loadDotTuyenSinh();
    await this.loadDanhSachDoan();
    this.tinhSoDoan();
  },
};
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.sidebar {
  width: 250px;
  padding: 20px;
  min-height: 100vh;
}

.sidebar-header {
  font-size: 1.6rem;
  font-weight: bold;
  text-align: center;
  padding: 15px 0;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
}

.header {
  background: white;
  padding: 20px 30px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header h5 {
  margin: 0;
  color: #1e3c72;
  font-weight: 600;
  font-size: 1.4rem;
}

.footer {
  background: #2c3e50;
  color: white;
  padding: 20px;
  text-align: center;
  margin-top: auto;
  font-size: 1.4rem;
}

.title-main {
  color: #000066;
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.stat-card {
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 1.4rem;
  color: #6c757d;
}

.stat-card-blue .stat-number {
  color: #0d6efd;
}

.stat-card-green .stat-number {
  color: #28a745;
}

.stat-card-orange .stat-number {
  color: #fd7e14;
}

.stat-card-purple .stat-number {
  color: #6f42c1;
}

.card {
  border: none;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-header {
  background: #0d6efd;
  border: none;
  padding: 15px 20px;
  font-size: 1.4rem;
}

.card-header.bg-success {
  background: #28a745 !important;
}

.card-body {
  padding: 25px;
  font-size: 1.4rem;
}

.form-label {
  color: #495057;
  margin-bottom: 8px;
  font-size: 1.4rem;
}

.form-select,
.form-control {
  border: 1px solid #ced4da;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 1.4rem;
}

.btn {
  border-radius: 6px;
  padding: 10px 20px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
}

.btn-success {
  background: #28a745;
  color: white;
}

.btn-primary {
  background: #0d6efd;
  color: white;
}

.btn-danger {
  background: #dc3545;
  color: white;
}

.btn-warning {
  background: #ffc107;
  color: #000;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-sm {
  padding: 5px 10px;
  font-size: 1.4rem;
}

.alert {
  border-radius: 8px;
  border: none;
  padding: 15px 20px;
  font-size: 1.4rem;
}

.alert-info {
  background: #d1ecf1;
  color: #0c5460;
}

.alert-warning {
  background: #fff3cd;
  color: #856404;
}

.table {
  margin-bottom: 0;
  font-size: 1.4rem;
}

.table thead th {
  background: #f8f9fa;
  color: #495057;
  font-weight: 600;
  border-bottom: 2px solid #dee2e6;
  padding: 12px;
  font-size: 1.4rem;
}

.table tbody td {
  padding: 12px;
  vertical-align: middle;
  font-size: 1.4rem;
}

.table-hover tbody tr:hover {
  background-color: #f1f3f5;
}

.badge {
  padding: 6px 12px;
  font-size: 1.4rem;
  font-weight: 500;
  border-radius: 5px;
}

.pagination {
  margin: 0;
  font-size: 1.4rem;
}

.page-link {
  color: #0d6efd;
  border: 1px solid #dee2e6;
  padding: 8px 12px;
  margin: 0 2px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.4rem;
}

.page-item.active .page-link {
  background-color: #0d6efd;
  border-color: #0d6efd;
  color: white;
}

.page-item.disabled .page-link {
  color: #6c757d;
  cursor: not-allowed;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  font-size: 1.4rem;
}

.modal-header {
  padding: 20px 25px;
  border-bottom: 2px solid #e9ecef;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px 12px 0 0;
  font-size: 1.4rem;
}

.modal-title {
  margin: 0;
  font-size: 1.6rem;
  font-weight: 600;
}

.btn-close-modal {
  background: transparent;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  padding: 0;
  width: 35px;
  height: 35px;
}

.modal-body {
  padding: 25px;
  font-size: 1.4rem;
}

.modal-footer {
  padding: 15px 25px;
  border-top: 1px solid #e9ecef;
  display: flex;
  justify-content: flex-end;
  font-size: 1.4rem;
}

.text-start {
  text-align: left !important;
}

.text-center {
  text-align: center !important;
}

.text-muted {
  color: #6c757d !important;
  font-size: 1.4rem;
}

.text-success {
  color: #28a745 !important;
  font-size: 1.4rem;
}

.text-danger {
  color: #dc3545 !important;
  font-size: 1.4rem;
}

.fw-bold {
  font-weight: bold !important;
}

.d-flex {
  display: flex !important;
}

.flex-column {
  flex-direction: column !important;
}

.flex-grow-1 {
  flex-grow: 1 !important;
}

.align-items-center {
  align-items: center !important;
}

.align-items-end {
  align-items: flex-end !important;
}

.justify-content-between {
  justify-content: space-between !important;
}

.mb-0 {
  margin-bottom: 0 !important;
}

.mb-2 {
  margin-bottom: 0.5rem !important;
}

.mb-3 {
  margin-bottom: 1rem !important;
}

.mb-4 {
  margin-bottom: 1.5rem !important;
}

.mt-2 {
  margin-top: 0.5rem !important;
}

.mt-3 {
  margin-top: 1rem !important;
}

.me-1 {
  margin-right: 0.25rem !important;
}

.me-2 {
  margin-right: 0.5rem !important;
}

.ms-2 {
  margin-left: 0.5rem !important;
}

.p-4 {
  padding: 1.5rem !important;
}

.py-4 {
  padding-top: 1.5rem !important;
  padding-bottom: 1.5rem !important;
}

.w-100 {
  width: 100% !important;
}

.w-auto {
  width: auto !important;
}

.d-inline-block {
  display: inline-block !important;
}

.mx-1 {
  margin-left: 0.25rem !important;
  margin-right: 0.25rem !important;
}

.row {
  display: flex;
  flex-wrap: wrap;
  margin-left: -0.75rem;
  margin-right: -0.75rem;
}

.col-md-2,
.col-md-3,
.col-md-4,
.col-md-6,
.col-md-12 {
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  width: 100%;
}

@media (min-width: 768px) {
  .col-md-2 {
    width: 16.666667%;
  }

  .col-md-3 {
    width: 25%;
  }

  .col-md-4 {
    width: 33.333333%;
  }

  .col-md-6 {
    width: 50%;
  }

  .col-md-12 {
    width: 100%;
  }
}

.min-vh-100 {
  min-height: 100vh !important;
}

.table-responsive {
  overflow-x: auto;
}

.table-bordered {
  border: 1px solid #dee2e6;
}

.table-light {
  background-color: #f8f9fa;
}

.bg-primary {
  background-color: #0d6efd !important;
}

.bg-success {
  background-color: #28a745 !important;
}

.bg-info {
  background-color: #17a2b8 !important;
}

.bg-warning {
  background-color: #ffc107 !important;
}

.text-white {
  color: white !important;
}

.text-dark {
  color: #212529 !important;
}

.show-line {
  width: 60px;
}

.modal-lg {
  max-width: 1000px;
}

.filter-dot-select {
  width: 250px;
}

.gap-2 {
  gap: 0.5rem;
}

.sticky-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #f8f9fa;
}

.card-header i {
  font-size: 1.2rem;
}

.btn i {
  font-size: 1rem;
}

.badge {
  font-size: 1.3rem;
}

/* Hiệu ứng hover cho stat cards */
.stat-card {
  transition: all 0.3s ease;
  cursor: pointer;
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
}

/* Style cho nút quản lý đợt */
.btn-info {
  background: #17a2b8;
  border: none;
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-info:hover {
  background: #138496;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(23, 162, 184, 0.3);
}

/* Table hover effect */
.table-hover tbody tr:hover {
  background-color: #f1f3f5;
  cursor: pointer;
}

/* Badge colors cho trạng thái đợt */
.badge.bg-secondary {
  background-color: #6c757d !important;
}

/* Alert với icon */
.alert i {
  font-size: 1.4rem;
  vertical-align: middle;
}

/* Style cho form trong modal */
.modal-body .card {
  border: none;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
}

.modal-body .card-header {
  border-radius: 8px 8px 0 0;
}

/* Pagination active state */
.pagination .page-item.active .page-link {
  background-color: #0d6efd;
  border-color: #0d6efd;
  font-weight: 600;
}

/* Empty state style */
.fa-inbox {
  color: #dee2e6;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .filter-dot-select {
    width: 100%;
    margin-bottom: 0.5rem;
  }

  .gap-2 {
    flex-direction: column;
  }

  .modal-lg {
    max-width: 95%;
  }
}
</style>
