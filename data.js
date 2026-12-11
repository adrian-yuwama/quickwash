var KEY = "quickwash_bookings";

function seedData() {
  return [
    { id: 1, plate: "BAK 4521", service: "Full wash", price: 120, method: "MTN Mobile Money", status: "done", worker: "Joseph", paid: true },
    { id: 2, plate: "ALB 9087", service: "Basic wash", price: 50, method: "Airtel Money", status: "done", worker: "Mwila", paid: true },
    { id: 3, plate: "ABX 7734", service: "Basic wash", price: 50, method: "Cash", status: "done", worker: "Joseph", paid: false },
    { id: 4, plate: "BAM 2209", service: "Premium polish", price: 200, method: "MTN Mobile Money", status: "washing", worker: "Chanda", paid: true },
    { id: 5, plate: "BCD 1180", service: "Full wash", price: 120, method: "Airtel Money", status: "waiting", worker: "Mwila", paid: true }
  ];
}

function loadBookings() {
  try {
    var d = localStorage.getItem(KEY);
    if (d) return JSON.parse(d);
  } catch (e) {}
  return seedData();
}

function saveBookings(b) {
  try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) {}
}

function resetDemo() {
  saveBookings(seedData());
}