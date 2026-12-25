const profiles = [
  {
    id: 1,
    name: "Minh Anh",
    age: 22,
    gender: "Nữ",
    location: "Hà Nội",
    pricePerHour: 250000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    bio: "Vui tính, biết lắng nghe, gu thời trang nhẹ nhàng. Chụp ảnh đẹp và nói chuyện rất tự nhiên.",
    services: ["Đi cafe & Trò chuyện", "Xem phim", "Chụp ảnh sống ảo", "Dự tiệc / Sự kiện"]
  },
  {
    id: 2,
    name: "Gia Huy",
    age: 24,
    gender: "Nam",
    location: "Hà Nội",
    pricePerHour: 280000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    bio: "Lịch sự, ga lăng, giao tiếp tốt. Phù hợp đi dự tiệc, sự kiện công ty hoặc ra mắt gia đình.",
    services: ["Dự tiệc / Sự kiện", "Ra mắt gia đình", "Đi cafe & Trò chuyện"]
  },
  {
    id: 3,
    name: "Thảo Vy",
    age: 21,
    gender: "Nữ",
    location: "TP.HCM",
    pricePerHour: 220000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    bio: "Năng động, thích dạo phố, xem phim và chơi game cùng bạn bè. Đúng giờ và rất nhiệt tình.",
    services: ["Chơi game", "Xem phim", "Đi cafe & Trò chuyện"]
  },
  {
    id: 4,
    name: "Quốc Bảo",
    age: 25,
    gender: "Nam",
    location: "TP.HCM",
    pricePerHour: 300000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    bio: "Trưởng thành, am hiểu ẩm thực và du lịch. Hỗ trợ chụp ảnh ngoại cảnh và đi tiệc sang trọng.",
    services: ["Dự tiệc / Sự kiện", "Chụp ảnh sống ảo", "Ra mắt gia đình"]
  },
  {
    id: 5,
    name: "Khánh Linh",
    age: 23,
    gender: "Nữ",
    location: "Đà Nẵng",
    pricePerHour: 200000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    bio: "Dịu dàng, am hiểu các quán cafe đẹp ở Đà Nẵng. Luôn tạo cảm giác thoải mái khi trò chuyện.",
    services: ["Đi cafe & Trò chuyện", "Chụp ảnh sống ảo", "Xem phim"]
  },
  {
    id: 6,
    name: "Đức Minh",
    age: 23,
    gender: "Nam",
    location: "Đà Nẵng",
    pricePerHour: 230000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    bio: "Thân thiện, chơi game giỏi, biết lái xe máy đưa đón dạo phố biển cuối tuần.",
    services: ["Chơi game", "Đi cafe & Trò chuyện", "Xem phim"]
  }
];

let selectedService = "all";
let currentProfile = null;
let myBookings = JSON.parse(localStorage.getItem("rentbae_bookings") || "[]");

const profileGrid = document.getElementById("profileGrid");
const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const locationFilter = document.getElementById("locationFilter");
const serviceTags = document.querySelectorAll("#serviceTags .tag");

const bookingModal = document.getElementById("bookingModal");
const myBookingsModal = document.getElementById("myBookingsModal");
const bookingForm = document.getElementById("bookingForm");
const bookingHours = document.getElementById("bookingHours");
const totalPriceEl = document.getElementById("totalPrice");
const bookingCountEl = document.getElementById("bookingCount");

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + " đ";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

function renderProfiles() {
  const keyword = searchInput.value.trim().toLowerCase();
  const gender = genderFilter.value;
  const location = locationFilter.value;

  const filtered = profiles.filter((p) => {
    const matchKeyword =
      p.name.toLowerCase().includes(keyword) ||
      p.bio.toLowerCase().includes(keyword) ||
      p.services.some((s) => s.toLowerCase().includes(keyword));
    const matchGender = gender === "all" || p.gender === gender;
    const matchLocation = location === "all" || p.location === location;
    const matchService =
      selectedService === "all" || p.services.includes(selectedService);

    return matchKeyword && matchGender && matchLocation && matchService;
  });

  if (filtered.length === 0) {
    profileGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#6b7280;">Không tìm thấy hồ sơ phù hợp. Hãy thử đổi bộ lọc!</p>`;
    return;
  }

  profileGrid.innerHTML = filtered
    .map(
      (p) => `
      <div class="card">
        <div class="card-img-wrap">
          <img src="${p.image}" alt="${p.name}" />
          <div class="badge-rating">⭐ ${p.rating}</div>
        </div>
        <div class="card-body">
          <div class="card-header">
            <h3>${p.name}, ${p.age}</h3>
            <span class="card-location">📍 ${p.location}</span>
          </div>
          <p class="card-bio">${p.bio}</p>
          <div class="service-chips">
            ${p.services.map((s) => `<span class="chip">${s}</span>`).join("")}
          </div>
          <div class="card-footer">
            <div class="price">${formatVND(p.pricePerHour)} <small>/ giờ</small></div>
            <button class="btn-primary" onclick="openBooking(${p.id})">Đặt lịch</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openBooking(profileId) {
  currentProfile = profiles.find((p) => p.id === profileId);
  if (!currentProfile) return;

  document.getElementById("modalProfileInfo").innerHTML = `
    <img src="${currentProfile.image}" alt="${currentProfile.name}" />
    <div>
      <h3>${currentProfile.name}, ${currentProfile.age}</h3>
      <p style="color:#6b7280; font-size:0.9rem;">${currentProfile.location} • ${formatVND(currentProfile.pricePerHour)}/giờ</p>
    </div>
  `;

  const serviceSelect = document.getElementById("bookingService");
  serviceSelect.innerHTML = currentProfile.services
    .map((s) => `<option value="${s}">${s}</option>`)
    .join("");

  bookingHours.value = 2;
  updateTotalPrice();
  bookingModal.classList.add("show");
}

function updateTotalPrice() {
  if (!currentProfile) return;
  const hours = Math.max(1, parseInt(bookingHours.value || "1", 10));
  totalPriceEl.textContent = formatVND(hours * currentProfile.pricePerHour);
}

function updateBookingCount() {
  bookingCountEl.textContent = myBookings.length;
}

function renderMyBookings() {
  const list = document.getElementById("myBookingsList");
  if (myBookings.length === 0) {
    list.innerHTML = `<p style="color:#6b7280; text-align:center;">Bạn chưa có lịch đặt nào.</p>`;
    return;
  }

  list.innerHTML = myBookings
    .map(
      (b, idx) => `
      <div class="booking-item">
        <strong>${b.name}</strong> — ${b.service}<br/>
        📅 ${b.date} lúc ${b.time} (${b.hours} giờ)<br/>
        📍 ${b.place}<br/>
        💰 Tổng: <strong>${formatVND(b.total)}</strong>
        <div style="margin-top:8px;">
          <button class="btn-outline" style="padding:4px 10px; font-size:0.8rem;" onclick="cancelBooking(${idx})">Hủy lịch</button>
        </div>
      </div>
    `
    )
    .join("");
}

function cancelBooking(index) {
  myBookings.splice(index, 1);
  localStorage.setItem("rentbae_bookings", JSON.stringify(myBookings));
  updateBookingCount();
  renderMyBookings();
  showToast("Đã hủy lịch đặt.");
}

// Event Listeners
searchInput.addEventListener("input", renderProfiles);
genderFilter.addEventListener("change", renderProfiles);
locationFilter.addEventListener("change", renderProfiles);

serviceTags.forEach((tag) => {
  tag.addEventListener("click", () => {
    serviceTags.forEach((t) => t.classList.remove("active"));
    tag.classList.add("active");
    selectedService = tag.dataset.service;
    renderProfiles();
  });
});

bookingHours.addEventListener("input", updateTotalPrice);

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentProfile) return;

  const hours = Math.max(1, parseInt(bookingHours.value || "1", 10));
  const booking = {
    name: currentProfile.name,
    service: document.getElementById("bookingService").value,
    date: document.getElementById("bookingDate").value,
    time: document.getElementById("bookingTime").value,
    hours,
    place: document.getElementById("bookingPlace").value,
    note: document.getElementById("bookingNote").value,
    total: hours * currentProfile.pricePerHour
  };

  myBookings.unshift(booking);
  localStorage.setItem("rentbae_bookings", JSON.stringify(myBookings));
  updateBookingCount();

  bookingModal.classList.remove("show");
  bookingForm.reset();
  showToast(`Đặt lịch với ${booking.name} thành công!`);
});

document.getElementById("closeBookingModal").addEventListener("click", () => {
  bookingModal.classList.remove("show");
});

document.getElementById("btnMyBookings").addEventListener("click", () => {
  renderMyBookings();
  myBookingsModal.classList.add("show");
});

document.getElementById("closeMyBookingsModal").addEventListener("click", () => {
  myBookingsModal.classList.remove("show");
});

// Khởi chạy ban đầu
renderProfiles();
updateBookingCount();
