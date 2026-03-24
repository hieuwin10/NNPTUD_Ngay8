# Danh sách API Project NNPTUD-C3

**Base URL:** `http://localhost:3000`

---

## 1. Authentication
**Prefix:** `/api/v1/auth`

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/login` | Đăng nhập hệ thống | No |
| POST | `/register` | Đăng ký tài khoản mới | No |
| GET | `/me` | Lấy thông tin cá nhân hiện tại | Yes (Cookie: TOKEN_NNPTUD_C3) |
| POST | `/changepassword` | Đổi mật khẩu | Yes |
| POST | `/logout` | Đăng xuất | Yes |
| POST | `/forgotpassword` | Yêu cầu khôi phục mật khẩu qua email | No |
| POST | `/resetpassword/:token` | Cập nhật mật khẩu mới bằng token | No |

---

## 2. Users
**Prefix:** `/api/v1/users`

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/` | Lấy danh sách tất cả người dùng | Yes (ADMIN/MODERATOR) |
| GET | `/:id` | Lấy thông tin chi tiết người dùng theo ID | No |
| POST | `/` | Tạo người dùng mới | No |
| PUT | `/:id` | Cập nhật thông tin người dùng | No |
| DELETE | `/:id` | Xóa người dùng (Soft Delete) | No |

---

## 3. Products
**Prefix:** `/api/v1/products`

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/` | Lấy danh sách sản phẩm (Hỗ trợ query: `title`, `minprice`, `maxprice`) | No |
| GET | `/:id` | Lấy chi tiết sản phẩm | No |
| POST | `/` | Tạo sản phẩm mới (Tự động tạo Inventory) | No |
| PUT | `/:id` | Cập nhật sản phẩm | No |
| DELETE | `/:id` | Xóa sản phẩm (Soft Delete) | No |

---

## 4. Categories
**Prefix:** `/api/v1/categories`

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/` | Lấy danh sách danh mục | No |
| GET | `/:id` | Lấy chi tiết danh mục | No |
| POST | `/` | Tạo danh mục mới | No |
| PUT | `/:id` | Cập nhật danh mục | No |
| DELETE | `/:id` | Xóa danh mục (Soft Delete) | No |

---

## 5. Roles
**Prefix:** `/api/v1/roles`

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/` | Lấy danh sách quyền/vai trò | No |
| GET | `/:id` | Lấy chi tiết quyền | No |
| POST | `/` | Tạo quyền mới | No |
| PUT | `/:id` | Cập nhật quyền | No |
| DELETE | `/:id` | Xóa quyền | No |

---

## 6. Cart (Giỏ hàng)
**Prefix:** `/api/v1/carts`

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/` | Lấy danh sách sản phẩm trong giỏ hàng | Yes |
| POST | `/add` | Thêm sản phẩm vào giỏ hàng | Yes |
| POST | `/remove` | Xóa hoặc giảm số lượng sản phẩm trong giỏ hàng | Yes |

---

## 7. Upload & Excel
**Prefix:** `/api/v1/upload`

| Method | Endpoint | Description | Note |
| :--- | :--- | :--- | :--- |
| POST | `/one_image` | Upload 1 ảnh | Body: key `file` |
| POST | `/multiple_images` | Upload tối đa 5 ảnh | Body: key `files` |
| GET | `/:filename` | Xem/Tải ảnh đã upload | |
| POST | `/excel` | Upload file Excel và đọc dữ liệu | Body: key `file` |

---

## 8. General
**Prefix:** `/`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/` | Home page (Render index view) |
