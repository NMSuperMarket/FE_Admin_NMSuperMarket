# NMSuperMarket — Giao diện Quản trị (`FE_Admin_NMSuperMarket`)

Trang quản trị nội bộ (Dashboard) của hệ thống siêu thị **NMSuperMarket**, xây dựng bằng **React 19 + Vite + TailwindCSS v4 + Chart.js + Zustand**, đồng bộ ngôn ngữ thiết kế tối giản và hệ thống hiệu ứng **Tactile Spring Animation** với phía Khách hàng.

---

## Tính năng & Ảnh chụp giao diện

### 1. Đăng nhập Quản trị viên
- Xác thực tài khoản quản trị qua JWT (`auth-storage-admin`), bảo vệ toàn bộ route `/admin/*` bằng `ProtectedRoute` kiểm tra quyền `admin`.

![Trang đăng nhập Admin](docs/screenshots/01-admin-login.png)

### 2. Tổng quan kinh doanh (Dashboard)
- **4 thẻ KPI** có hiệu ứng xuất hiện tuần tự (*staggered fade-up*) và nâng nổi khi rê chuột (`.admin-card`): *Doanh thu hôm nay*, *Đơn hàng mới*, *Chờ xử lý*, *Sắp hết hàng*.
- **Biểu đồ doanh thu 7 ngày qua** (Chart.js `Line` + vùng phủ gradient xanh ngọc `#119c72`).
- **Danh sách sản phẩm bán chạy** hiển thị ảnh thumbnail, số lượng đã bán và đơn giá.

![Dashboard tổng quan kinh doanh](docs/screenshots/02-admin-dashboard.png)

### 3. Quản lý Sản phẩm
- Bảng danh sách sản phẩm hỗ trợ tìm kiếm theo tên hoặc mã SKU, thêm mới / chỉnh sửa qua `ProductFormModal`, cập nhật giá bán, tồn kho và trạng thái.

![Trang quản lý sản phẩm](docs/screenshots/03-admin-products.png)

### 4. Quản lý Đơn hàng
- Tìm kiếm theo mã đơn hàng hoặc tên khách hàng, theo dõi trạng thái thanh toán, tổng tiền và thao tác cập nhật tiến độ đơn hàng.

![Trang quản lý đơn hàng](docs/screenshots/04-admin-orders.png)

### 5. Quản lý Tồn kho
- Theo dõi số lượng tồn kho tại route `/admin/inventory` để cảnh báo mặt hàng sắp hết và kịp thời nhập hàng.

---

## Luồng hoạt động (Admin Flow)

```mermaid
flowchart TD
    A[Trang /login] --> B[Đăng nhập tài khoản role = admin]
    B --> C[Lưu JWT & user vào auth-storage-admin]
    C --> D[AdminLayout: Sidebar + Topbar + Outlet]
    D --> E[Tổng quan /admin/dashboard]
    D --> F[Sản phẩm /admin/products]
    D --> G[Đơn hàng /admin/orders]
    D --> H[Tồn kho /admin/inventory]
    E --> E1[Gọi dashboardService.getStats - Fallback dữ liệu mẫu khi API lỗi]
    F --> F1[Thêm / Sửa / Xóa sản phẩm qua ProductFormModal]
    G --> G1[Xem chi tiết & Cập nhật trạng thái đơn hàng]
    H --> H1[Theo dõi số lượng & cảnh báo sắp hết hàng]
```

---

## Hệ thống hiệu ứng Tactile Animation
- **Spring Curve**: `--ux-spring: cubic-bezier(0.34, 1.45, 0.64, 1)` và `--ux-ease: cubic-bezier(0.2, 0.8, 0.2, 1)`.
- **`.admin-in`**: Hiệu ứng xuất hiện trồi nhẹ có độ trễ nối tiếp (`animationDelay`) cho KPI cards, biểu đồ và bảng.
- **`.admin-card`**: Đổ bóng mềm & nâng thẻ mượt khi hover.
- **`.admin-press`**: Phản hồi thu nhỏ nhẹ khi nhấn nút/menu sidebar.
- **Sidebar & Topbar**: Menu item dịch chuyển ngang nhẹ khi hover (`hover:translate-x-1`), ô tìm kiếm có phím tắt gợi ý `Ctrl K`, hỗ trợ `prefers-reduced-motion: reduce`.

---

## Cài đặt & Chạy dự án

```bash
npm install
copy .env.example .env
npm run dev
# Truy cập: http://localhost:5174
```

Kiểm tra bản build production:
```bash
npm run build
```

> Xem thêm hướng dẫn cài đặt chi tiết tại [README_SETUP.md](README_SETUP.md).
