# 🛍️ MAI TRINH STUDIO — Full Stack E-Commerce

---

## 👤 Thông Tin Sinh Viên

| | |
|---|---|
| **Họ tên** | Nguyễn Văn Hà |
| **MSSV** | 2122110132 |
| **Học phần** | Lập Trình JavaScript — 3TC (30 tiết LT + 40 tiết TH/1SV) |
| **Giảng viên** | Nguyễn Thái Khánh Quyên |

---

## 📁 Cấu Trúc Dự Án

```
JavaScript/
├── NguyenVanHa-frontend/     # Next.js 15 — Giao diện người dùng & quản trị
└── laravel-api - v.0.0.2/    # Laravel — REST API Backend
```

---

## 🖥️ Frontend — Next.js 15

### Công nghệ sử dụng

- **Next.js 15** (App Router)
- **Tailwind CSS**
- **Axios**

### Cấu trúc thư mục

```
NguyenVanHa-frontend/
├── src/
│   ├── app/
│   │   ├── (shop)/                   # Giao diện người dùng
│   │   │   ├── layout.jsx            # Header + Footer
│   │   │   ├── page.jsx              # Trang chủ
│   │   │   ├── products/             # Danh sách & chi tiết sản phẩm
│   │   │   ├── cart/                 # Giỏ hàng
│   │   │   ├── posts/                # Bài viết
│   │   │   ├── profile/              # Trang cá nhân
│   │   │   ├── login/                # Đăng nhập
│   │   │   └── register/             # Đăng ký
│   │   ├── admin/                    # Giao diện quản trị
│   │   │   ├── layout.jsx            # Sidebar + AdminHeader
│   │   │   ├── page.jsx
│   │   │   ├── products/             # Quản lý sản phẩm
│   │   │   ├── categories/           # Quản lý danh mục
│   │   │   ├── brands/               # Quản lý thương hiệu
│   │   │   ├── orders/               # Quản lý đơn hàng
│   │   │   ├── posts/                # Quản lý bài viết
│   │   │   └── login/                # Đăng nhập admin
│   │   ├── globals.css
│   │   └── layout.js                 # Root layout
│   ├── components/
│   │   ├── admin/
│   │   │   ├── table/
│   │   │   │   └── AdminTable.jsx
│   │   │   ├── AdminButton.jsx
│   │   │   ├── AdminHeader.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── Empty.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── LogoutButton.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Table.jsx
│   │   └── shop/
│   │       ├── cart/
│   │       │   └── CartItem.jsx
│   │       ├── product/
│   │       │   ├── BrandFilter.jsx
│   │       │   ├── CategoryFilter.jsx
│   │       │   ├── PriceFilter.jsx
│   │       │   ├── ProductCard.jsx
│   │       │   ├── ProductDetail.jsx
│   │       │   ├── ProductList.jsx
│   │       │   ├── SearchBar.jsx
│   │       │   └── SortFilter.jsx
│   │       ├── Footer.jsx
│   │       ├── Header.jsx
│   │       └── Menu.jsx
│   ├── config/
│   │   └── api.js
│   ├── data/
│   │   ├── adminMenu.js
│   │   ├── menu.js
│   │   ├── product.js
│   │   └── products.js
│   ├── helper/
│   ├── lib/
│   │   └── axiosClient.js
│   ├── services/
│   │   ├── authServices.js
│   │   ├── brandServices.js
│   │   ├── categoryServices.js
│   │   ├── postServices.js
│   │   └── productServices.js
│   └── utils/
├── .env.local
├── next.config.mjs
├── tailwind.config.js
└── package.json
```

### Tính năng đã thực hiện

**Buổi 8 — Cài đặt & Routing**
- Cài đặt Next.js 15, Axios, cấu hình `.env.local`
- Tạo cấu trúc thư mục chuẩn App Router
- Thiết lập routing Shop và Admin

**Buổi 9 — Dựng UI**
- Layout Shop (Header + Footer) và Admin (Sidebar + AdminHeader)
- Component hóa giao diện: ProductCard, ProductList, Menu
- Tích hợp Tailwind CSS với theme tùy chỉnh

**Buổi 10 — Kết nối API & Load dữ liệu**
- Cấu hình Axios Client (`axiosClient.js`)
- Xây dựng Service Layer tách biệt UI và Data
- Load sản phẩm trang Shop, chi tiết sản phẩm, trang Admin
- Load dữ liệu các module: Category, Brand, Post, Order

**Buổi 11 — Trang Sản Phẩm & Filter**
- Filter sản phẩm theo danh mục, thương hiệu, khoảng giá (server-side)
- Tìm kiếm sản phẩm theo tên
- Sắp xếp theo giá tăng/giảm, mới nhất
- Phân trang sản phẩm

**Buổi 12 — Xác thực người dùng**
- Đăng ký tài khoản (họ tên, username, email, mật khẩu, SĐT, địa chỉ, ngày sinh, giới tính, ảnh đại diện)
- Đăng nhập với tùy chọn "Ghi nhớ đăng nhập"
- Lưu token vào `localStorage` / `sessionStorage`
- Kiểm tra trạng thái đăng nhập khi reload trang (`isAuthenticated`)
- Hiển thị Login/Register hoặc Username/Logout tùy trạng thái
- Đăng xuất và gọi API thu hồi token

### Cài đặt & Chạy

```bash
cd NguyenVanHa-frontend
npm install
```

Tạo file `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_IMAGE_URL=http://localhost:8000/storage/
```

```bash
npm run dev
# Chạy tại http://localhost:3000
```

---

## ⚙️ Backend — Laravel API

### Công nghệ sử dụng

- **Laravel** + **Sanctum** (xác thực token)
- **MySQL**

### Cài đặt & Chạy

```bash
cd "laravel-api - v.0.0.2"
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
# Chạy tại http://localhost:8000
```

### API đã sử dụng

**Xác thực (Auth)**

| Phương thức | Endpoint | Mô tả |
|---|---|---|
| POST | `/api/auth/local/register` | Đăng ký tài khoản người dùng |
| POST | `/api/auth/local` | Đăng nhập, trả về access token |
| POST | `/api/admin/login` | Đăng nhập quản trị viên |
| POST | `/api/logout` | Đăng xuất, thu hồi token |

**Sản phẩm (Product)**

| Phương thức | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/products` | Lấy tất cả sản phẩm |
| GET | `/api/newProducts/{limit}` | Sản phẩm mới |
| GET | `/api/saleProducts/{limit}` | Sản phẩm đang sale |
| GET | `/api/hotProducts/{limit}` | Sản phẩm hot |
| GET | `/api/showDetails/{slug}` | Chi tiết sản phẩm |
| GET | `/api/activeProductsByPageSize` | Sản phẩm phân trang + filter |
| GET | `/api/productsByPageSize` | Sản phẩm admin phân trang |
| GET | `/api/products/{id}` | Lấy sản phẩm theo ID |
| POST | `/api/products` | Tạo sản phẩm mới |
| POST | `/api/products/{id}?_method=PUT` | Cập nhật sản phẩm |
| DELETE | `/api/products/{id}` | Xóa mềm sản phẩm |

**Danh mục (Category)**

| Phương thức | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/categories` | Lấy tất cả danh mục |
| GET | `/api/activeCategories` | Danh mục đang hoạt động |
| GET | `/api/categoriesByPageSize` | Danh mục phân trang |
| GET | `/api/showById/{id}` | Chi tiết danh mục |
| POST | `/api/categories` | Tạo danh mục mới |
| PUT | `/api/categories/{id}` | Cập nhật danh mục |
| DELETE | `/api/categories/{id}` | Xóa mềm danh mục |

**Thương hiệu (Brand)**

| Phương thức | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/activeBrands` | Lấy thương hiệu đang hoạt động |

**Bài viết (Post)**

| Phương thức | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/posts` | Lấy tất cả bài viết |
| GET | `/api/postsByPageSize` | Bài viết phân trang |
| GET | `/api/posts/{slug}` | Chi tiết bài viết |
| POST | `/api/posts` | Tạo bài viết mới |
| POST | `/api/posts/{id}?_method=PUT` | Cập nhật bài viết |
| DELETE | `/api/posts/{id}` | Xóa bài viết |
