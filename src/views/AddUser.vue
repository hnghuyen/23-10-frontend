<template>
  <div class="admin-dashboard d-flex">
    <Sidebar />

    <div class="main d-flex flex-column flex-grow-1 min-vh-100">
      <Header />

      <div class="p-4 flex-grow-1">
        <h2 class="mb-4 fw-bold" style="color: #000066">
          THÊM CÁN BỘ TUYỂN SINH
        </h2>

        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body p-4">
            <form @submit.prevent="handleSubmit">
              <!-- Tên đăng nhập -->
              <div class="mb-4">
                <label for="username" class="form-label fw-semibold"
                  >Tên đăng nhập</label
                >
                <input
                  type="text"
                  class="form-control form-control-lg modern-input"
                  id="username"
                  placeholder="Nhập tên đăng nhập"
                  v-model="form.username"
                />
              </div>

              <!-- Mật khẩu -->
              <div class="mb-4">
                <label for="password" class="form-label fw-semibold"
                  >Mật khẩu</label
                >
                <input
                  type="password"
                  class="form-control form-control-lg modern-input"
                  id="password"
                  placeholder="Nhập mật khẩu"
                  v-model="form.password"
                />
              </div>

              <!-- Họ tên -->
              <div class="mb-4">
                <label for="fullname" class="form-label fw-semibold"
                  >Họ tên</label
                >
                <input
                  type="text"
                  class="form-control form-control-lg modern-input"
                  id="fullname"
                  placeholder="Nhập họ tên"
                  v-model="form.fullname"
                />
              </div>

              <!-- Giới tính -->
              <div class="mb-4">
                <label for="gender" class="form-label fw-semibold"
                  >Giới tính</label
                >
                <select
                  id="gender"
                  class="form-select form-select-lg modern-input"
                  v-model="form.gender"
                >
                  <option value="">-- Chọn giới tính --</option>
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                  <option value="Khác">Khác</option>
                </select>
              </div>

              <!-- Ngày sinh -->
              <div class="mb-4">
                <label for="dob" class="form-label fw-semibold"
                  >Ngày sinh</label
                >
                <input
                  type="date"
                  class="form-control form-control-lg modern-input"
                  id="dob"
                  v-model="form.dob"
                />
              </div>

              <!-- Email -->
              <div class="mb-4">
                <label for="email" class="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  class="form-control form-control-lg modern-input"
                  id="email"
                  placeholder="Nhập email"
                  v-model="form.email"
                />
              </div>

              <!-- Số điện thoại -->
              <div class="mb-4">
                <label for="phone" class="form-label fw-semibold"
                  >Số điện thoại</label
                >
                <input
                  type="text"
                  class="form-control form-control-lg modern-input"
                  id="phone"
                  placeholder="Nhập số điện thoại"
                  v-model="form.phone"
                />
              </div>

              <!-- Nút hành động -->
              <div class="d-flex justify-content-end gap-3">
                <button
                  type="reset"
                  class="btn btn-lg btn-outline-secondary px-4"
                >
                  Hủy
                </button>
                <button type="submit" class="btn btn-lg btn-primary px-5">
                  Thêm
                </button>
              </div>
            </form>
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

export default {
  name: 'AddCBTS',
  components: {
    Sidebar,
    Header,
    Footer,
  },
  data() {
    return {
      form: {
        username: '',
        password: '',
        fullname: '',
        gender: '',
        dob: '',
        email: '',
        phone: '',
      },
    };
  },
  methods: {
    async handleSubmit() {
      const { username, password, fullname, gender, dob, email, phone } =
        this.form;
      if (
        !username ||
        !password ||
        !fullname ||
        !gender ||
        !dob ||
        !email ||
        !phone
      ) {
        alert('Vui lòng nhập đủ thông tin trước khi thêm!');
        return;
      }

      try {
        const response = await admissionService.createAdmissionCounselor(
          this.form
        );
        alert('Thêm cán bộ tuyển sinh thành công!');
        console.log('Kết quả:', response);
        this.resetForm();
      } catch (error) {
        console.error('Lỗi khi thêm cán bộ:', error);
        alert('Thêm cán bộ tuyển sinh thất bại!');
      }
    },
    resetForm() {
      this.form = {
        username: '',
        password: '',
        fullname: '',
        gender: '',
        dob: '',
        email: '',
        phone: '',
      };
    },
  },
};
</script>

<style scoped>
.modern-input {
  border-radius: 10px;
  border: 1.5px solid #d0d7de;
  padding: 12px 14px;
  font-size: 1.4rem;
  transition: all 0.3s ease;
}

.modern-input:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}

.card {
  border-radius: 16px !important;
}

button.btn {
  border-radius: 5px;
  font-weight: 600;
  transition: all 0.2s ease;
}

button.btn:hover {
  transform: translateY(-2px);
}
</style>
