// زر فتح وإغلاق القائمة الجانبية على الهاتف فقط
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("show");
  });
}

// رسالة تأكيد بسيطة عند إرسال فورم التواصل
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "شكراً لتواصلك معنا! تم استلام رسالتك بنجاح.";
    contactForm.reset();
  });
}