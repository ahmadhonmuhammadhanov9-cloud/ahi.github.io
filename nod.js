const moreBtn = document.querySelector(".more");
const modal = document.querySelector(".modal");
const clos = document.querySelector(".clos")

moreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "flex";
})

clos.addEventListener("click", () => {
    modal.style.display = "none";
})

// saytni rejimlarini almashtirish uchun tugma kodi
// Sahifa yuklanganda avvalgi tema yuklanadi
window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
}

function theme() {
    document.body.classList.toggle("dark");

    // localStorage ga saqlash
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// Telegramga xabar yuborish kodi
const TOKEN = "8550809241:AAGWEVsMawZZvd1LVKGUFyJ0EL6H9fpwnhc";
const CHAT_ID = "7927722178";

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const msg = document.getElementById("msg").value.trim();
    const eror = document.querySelector(".erortext");

    // Formani tekshirish
    if (name === "" || phone === "" || msg === "") {
        eror.textContent = "Ma'lumot to'liq emas!";
        return;
    } else {
        eror.innerText = ""; // xatolikni tozalash
    }

    const text = `🟢 Primework Infinite — yangi so‘rov

👤 Ism: ${name}
📞 user: ${phone}
📝 Xabar: ${msg}`;

    fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.ok) {
                alert("Xabar muvaffaqiyatli yuborildi!");
                document.getElementById("contactForm").reset(); // forma tozalanadi
            } else {
                eror.innerText = "Xabar yuborilmadi, qayta urinib ko‘ring!";
            }
        })
        .catch(error => {
            console.error("Xatolik:", error);
            eror.innerText = "Eror 404 internetni tekshiring!";
        });
});

