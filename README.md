# ReDirect - URL Redirect Manager

Một ứng dụng Next.js để quản lý và tùy chỉnh chuyển hướng URL với nhiều tùy chọn linh hoạt.

## Tính năng

- **Trang Admin (`/admin/redirect`)**: Giao diện quản lý trực quan để tạo, xem và xóa các chuyển hướng
- **Chuyển hướng tức thì**: Không có loading view, chuyển hướng ngay lập tức
- **Chuyển hướng có kiểm tra**: Hiển thị giao diện xác minh (giống reCAPTCHA) với:
  - Checkbox "Tôi không phải là người máy"
  - Đếm ngược thời gian tùy chỉnh trước khi chuyển hướng
  - Nút xác nhận để chuyển hướng

## Cách sử dụng

### Cài đặt

```bash
npm install
```

### Chạy ứng dụng

```bash
npm run dev
```

### Tạo chuyển hướng mới

1. Truy cập `http://localhost:3000/admin/redirect`
2. Điền thông tin:
   - **Slug**: Tên đường dẫn (ví dụ: `demo` sẽ tạo link `/demo`)
   - **URL Đích**: Địa chỉ website cần chuyển hướng đến
   - **Loại chuyển hướng**:
     - **Có kiểm tra**: Có loading view với checkbox và đếm ngược
     - **Tức thì**: Chuyển hướng ngay lập tức không có view
   - **Thời gian chờ**: Số giây chờ sau khi tick checkbox (chỉ khi chọn "Có kiểm tra")

### Xem trước chuyển hướng

Click vào icon mắt bên cạnh mỗi chuyển hướng trong danh sách để xem trước.

## Cấu trúc dự án

```
├── data/
│   └── redirects.json      # Lưu trữ dữ liệu chuyển hướng
├── src/
│   ├── app/
│   │   ├── [slug]/         # Trang chuyển hướng động
│   │   ├── admin/
│   │   │   └── redirect/   # Trang quản lý admin
│   │   └── api/
│   │       └── redirects/  # API endpoints
│   ├── components/         # Các component React
│   └── lib/               # Các hàm tiện ích
├── package.json
└── tsconfig.json
```

## API Endpoints

- `GET /api/redirects` - Lấy danh sách tất cả chuyển hướng
- `POST /api/redirects` - Tạo chuyển hướng mới
- `DELETE /api/redirects?slug=<slug>` - Xóa chuyển hướng

## Dữ liệu chuyển hướng

Dữ liệu được lưu trong file `data/redirects.json` với cấu trúc:

```json
{
  "redirects": [
    {
      "slug": "demo",
      "targetUrl": "https://google.com",
      "delay": 5,
      "instant": false,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```
