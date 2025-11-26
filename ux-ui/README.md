## UX/UI - Trang web bán hàng cơ bản

### 1) Mục tiêu & đối tượng
- **Mục tiêu**: Cho phép người dùng duyệt sản phẩm, xem chi tiết, thêm vào giỏ, thanh toán nhanh gọn.
- **Đối tượng**: Người dùng phổ thông, quen thuộc với mô hình e‑commerce; thiết bị di động là ưu tiên chính.
- **Nền tảng**: Web (responsive: Desktop/Tablet/Mobile).

### 2) Kiến trúc thông tin (IA)
- **Trang chủ**: Hero + danh mục nổi bật + lưới sản phẩm bán chạy.
- **Danh mục**: Bộ lọc (giá, thương hiệu, kích cỡ, màu), sắp xếp, phân trang.
- **Tìm kiếm**: Ô search trên header, gợi ý nhanh, trang kết quả có filter tương tự danh mục.
- **Chi tiết sản phẩm**: Ảnh lớn + gallery, tên, giá, biến thể, mô tả, thông số, đánh giá, nút thêm giỏ.
- **Giỏ hàng**: Danh sách sản phẩm, số lượng, giá tạm tính, phí vận chuyển ước tính, CTA thanh toán.
- **Thanh toán (Checkout)**: 3 bước gọn: Thông tin giao hàng → Phương thức vận chuyển → Thanh toán.
- **Tài khoản**: Đăng nhập/đăng ký, đơn hàng, địa chỉ, wishlist.

### 3) User flow chính
1. Vào trang chủ → duyệt danh mục hoặc tìm kiếm
2. Lọc/sắp xếp → chọn sản phẩm
3. Chi tiết sản phẩm → chọn biến thể → thêm giỏ
4. Vào giỏ → cập nhật số lượng → tiếp tục thanh toán
5. Điền thông tin → chọn vận chuyển → thanh toán → xác nhận

### 4) Wireframe (Web, ASCII)

Trang chủ (desktop web)
```
┌──────────────────────────────────────────────────────────────┐
│ Logo   Danh mục  Khuyến mãi  Blog   Search(🔍)   Account Cart │
├──────────────────────────────────────────────────────────────┤
│ [Hero banner / promo full width]                              │
├───────────────┬──────────────────────────────────────────────┤
│ Danh mục nổi  │ Sản phẩm nổi bật (grid 4 cột)                │
│ bật           │ [Img]  Tên sp        Giá     [★4.5]  [Thêm]  │
│ [A][B][C][D]  │ [Img]  Tên sp        Giá     [★4.2]  [Thêm]  │
│ ...           │ ...                                           │
├───────────────┴──────────────────────────────────────────────┤
│ Footer: CSKH | Điều khoản | Chính sách | Mạng xã hội         │
└──────────────────────────────────────────────────────────────┘
```

Chi tiết sản phẩm (desktop web)
```
┌──────────────────────────────────────────────────────────────┐
│ Logo …                                   Search …    Cart(1) │
├──────────────────────────────────────────────────────────────┤
│ [Ảnh lớn]     [Thumbs dọc]  │ Tên sản phẩm                   │
│                              │ Giá: 1.290.000đ               │
│                              │ Màu: [Đen][Trắng]             │
│                              │ Size: [S][M][L][XL]           │
│                              │ [Thêm vào giỏ]  [Mua ngay]    │
│                              │ Mô tả | Thông số | Đánh giá   │
└──────────────────────────────────────────────────────────────┘
```

Giỏ hàng (desktop web)
```
┌──────────────────────────────────────────────────────────────┐
│ Logo …                                              Cart(2)  │
├──────────────────────────────────────────────────────────────┤
│ Sản phẩm trong giỏ                │ Tóm tắt đơn hàng         │
│ [Img] Tên sp  Biến thể  SL[-][1][+] Giá  [X] │ Tạm tính  2.580k │
│ [Img] Tên sp  Biến thể  SL[-][2][+] Giá  [X] │ Vận chuyển   30k │
│ …                                            │ Tổng       2.610k │
│                                              │ [Thanh toán]      │
└──────────────────────────────────────────────────────────────┘
```

Trang chủ (mobile)
```
┌──────────────────────────────┐
│ Logo      Search(🔍)    ☰    │
├──────────────────────────────┤
│ [Hero banner / promo]        │
├──────────────────────────────┤
│ Danh mục nổi bật → [A][B][C] │
├──────────────────────────────┤
│ Sản phẩm hot                 │
│ [Img]  Tên sp     Giá  [★4.5]│
│ [Img]  Tên sp     Giá  [★4.2]│
│ ...                          │
├──────────────────────────────┤
│ Footer: CSKH | Chính sách    │
└──────────────────────────────┘
```

Chi tiết sản phẩm (mobile)
```
┌──────────────────────────────┐
│ ←      Tên sản phẩm      ♥   │
├──────────────────────────────┤
│ [Ảnh lớn - swipe gallery]    │
├──────────────────────────────┤
│ Giá: 1.290.000đ              │
│ Màu: [Đen][Trắng]            │
│ Size: [S][M][L][XL]          │
│ [Thêm vào giỏ]  [Mua ngay]   │
├──────────────────────────────┤
│ Mô tả | Thông số | Đánh giá  │
└──────────────────────────────┘
```

Giỏ hàng (mobile)
```
┌──────────────────────────────┐
│ ←        Giỏ hàng            │
├──────────────────────────────┤
│ [Img] Tên sp                 │
│ Biến thể  SL[-][1][+]  Giá   │
│ ---------------------------  │
│ Tạm tính:             2.580k │
│ Vận chuyển (ước tính): 30k   │
│ Tổng:                 2.610k │
│ [Tiếp tục thanh toán]        │
└──────────────────────────────┘
```

### 5) Nguyên tắc UX
- **Phân cấp rõ ràng**: Tiêu đề > Giá > CTA; màu nhấn đồng nhất.
- **Phản hồi trạng thái**: Hover/focus/active; loading khi thêm giỏ; thông báo lỗi form.
- **Tối giản bước**: Checkout 3 bước; lưu địa chỉ mặc định; autofill nếu có.
- **Khả dụng**: Tương phản đạt WCAG AA; focus ring rõ; hỗ trợ bàn phím; nhãn form đầy đủ.
- **Responsive (Web)**: Hỗ trợ Desktop/Tablet/Mobile; breakpoint ở 480/768/1024; ưu tiên mobile-first nhưng tối ưu trải nghiệm desktop.

### 6) Hệ thống giao diện
- **Typography**: Inter / System; 14/16/20/24/28 px; line-height 1.4–1.6.
- **Màu**:
  - Primary: #2563EB
  - Surface: #FFFFFF (light), #0F172A (dark)
  - Text: #111827 (light), #E5E7EB (dark)
- **Component**: Button, Input, Select, Checkbox, Radio, Badge, Tag, Card, Modal, Toast, Pagination.
- **Icon**: 16/20px, stroke 1.5px, bộ nhất quán (Heroicons/Phosphor).

### 7) Tương tác & trạng thái
- Button: default/hover/active/disabled/loading.
- Input: default/focus/error/success, trợ giúp dưới input.
- Thông báo: success/error/info với icon, auto dismiss hoặc đóng tay.

### 8) Deliverables
- **Figma**: Style guide + component library + 6 màn hình chính (Home, Catalog, Search, PDP, Cart, Checkout).
- **Prototype**: Flow web từ Home → PDP → Add to Cart → Checkout trên desktop và mobile.
- **Export**: PDF (A4), gồm bìa, tóm tắt, quy ước, wireframe, UI, prototype link.

Thêm Figma link của bạn tại đây:
- Figma: <điền liên kết của bạn>
- PDF: <đính kèm khi xuất>


