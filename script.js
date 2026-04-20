const modalMask = document.getElementById("modalMask");
const bookingModal = document.getElementById("bookingModal");
const bookNowBtn = document.getElementById("bookNowBtn");
const claimBtn = document.getElementById("claimBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const form = document.getElementById("bookingForm");
const phoneInput = document.getElementById("phoneInput");
const serviceSelect = document.getElementById("serviceSelect");
const formNotice = document.getElementById("formNotice");
const navItems = document.querySelectorAll(".nav-item");
const serviceAreaBtn = document.getElementById("serviceAreaBtn");

const openModal = () => {
  modalMask.hidden = false;
  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
  modalMask.hidden = true;
  bookingModal.classList.remove("open");
  bookingModal.setAttribute("aria-hidden", "true");
};

const setNotice = (text, type) => {
  formNotice.textContent = text;
  formNotice.classList.remove("ok", "err");
  if (type) formNotice.classList.add(type);
};

bookNowBtn.addEventListener("click", openModal);
claimBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
modalMask.addEventListener("click", closeModal);

serviceAreaBtn.addEventListener("click", () => {
  alert("当前开通区域：浦东新区、静安区、黄浦区、徐汇区");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = phoneInput.value.trim();
  const service = serviceSelect.value;

  if (!/^1\d{10}$/.test(phone)) {
    setNotice("手机号格式不正确，请输入 11 位大陆手机号。", "err");
    return;
  }

  if (!service) {
    setNotice("请选择服务类型。", "err");
    return;
  }

  setNotice(`预约成功：${service}。客服将在 10 分钟内联系您。`, "ok");
  form.reset();
  setTimeout(closeModal, 1200);
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
  });
});
