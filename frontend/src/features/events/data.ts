// Dữ liệu mẫu, sau này thay bằng GET /api/events
export const EVENTS = [
  {
    "slug": "cham-dem-live-in-saigon",
    "title": "Chạm Đêm — Live in Saigon",
    "category": "Nhạc sống",
    "date": "10.01.2027",
    "time": "20:00",
    "venue": "SECC — Quận 7",
    "price": 450000,
    "description": "Đại nhạc hội ngoài trời với Hà Lê, Mỹ Anh và ban nhạc Đèn Vàng."
  },
  {
    "slug": "giac-mong-dem-ram",
    "title": "Giấc Mộng Đêm Rằm",
    "category": "Sân khấu",
    "date": "08.02.2027",
    "time": "20:00",
    "venue": "Nhà hát Thành phố",
    "price": 280000,
    "description": "Vở diễn đêm trăng trên sân khấu lớn."
  },
  {
    "slug": "cuoi-xuyen-bien-gioi",
    "title": "Cười Xuyên Biên Giới",
    "category": "Sân khấu",
    "date": "15.01.2027",
    "time": "20:30",
    "venue": "Rạp Cười",
    "price": 250000,
    "description": "Đêm hài độc thoại."
  },
  {
    "slug": "xuong-sang-tao-01",
    "title": "Xưởng Sáng Tạo 01: Kể Chuyện Bằng Hình",
    "category": "Workshop",
    "date": "18.01.2027",
    "time": "09:00",
    "venue": "Toong — Lầu 3",
    "price": 200000,
    "description": "Workshop kể chuyện bằng hình ảnh."
  }
]

export type Event = (typeof EVENTS)[number]
export const money = (v: number) => v.toLocaleString('vi-VN') + 'đ'
export const cover = 'bg-[radial-gradient(circle_at_70%_20%,#14e06e66,transparent_60%),linear-gradient(#0f1c14,#050705)]'
