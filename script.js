// زر رسالة الترحيب
const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function() {
    document.getElementById("welcomeMessage").textContent =
        "أهلاً وسهلاً بك في موقعي! أتمنى لك زيارة ممتعة ❤️";
});

// زر تغيير لون الخلفية
const colorBtn = document.getElementById("colorBtn");

colorBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        colorBtn.textContent = "العودة للوضع الفاتح";
    } else {
        colorBtn.textContent = "تغيير لون الخلفية";
    }
});