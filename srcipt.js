const generateBtn = document.getElementById("generateBtn");
const qrCodeBox = document.getElementById("qrcode");
const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");



generateBtn.addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const website = document.getElementById("website").value.trim();
    const email = document.getElementById("email").value.trim();
    const job = document.getElementById("job").value.trim();
    const address = document.getElementById("address").value.trim();


    if (
        name === "" &&
        phone === "" &&
        website === "" &&
        email === "" &&
        job === "" &&
        address === ""
    ) {

        alert("Iltimos, ma'lumot kiriting!");

        return;
    }


    const vcard =
`BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL:${phone}
URL:${website}
EMAIL:${email}
TITLE:${job}
ADR:${address}
END:VCARD`;


    qrCodeBox.innerHTML = "";


    if (typeof QRCode === "undefined") {

        alert("QR Code kutubxonasi yuklanmadi!");

        return;
    }



    new QRCode(qrCodeBox, {
        text: vcard,
        width: 250,
        height: 250,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H

    });


    document.getElementById("vcard").textContent = vcard;

    document.getElementById("previewName").textContent =
        name || "Ism Familiya";


    document.getElementById("previewPhone").textContent =
        phone || "+998 90 123-45-67";


    document.getElementById("previewEmail").textContent =
        email || "email@example.com";


    document.getElementById("previewWebsite").textContent =
        website || "https://example.com";


    document.getElementById("previewAddress").textContent =
        address || "Toshkent, O'zbekiston";


    document.getElementById("previewJob").textContent =
        job || "IT mutaxassis";

});



downloadBtn.addEventListener("click", function () {
    const qrImage = document.querySelector("#qrcode img");
    const qrCanvas = document.querySelector("#qrcode canvas");


    if (qrImage) {
        const link = document.createElement("a");
        link.href = qrImage.src;
        link.download = "QR-vizitka.png";
        link.click();
        return;
    }


    if (qrCanvas) {
        const link = document.createElement("a");
        link.href = qrCanvas.toDataURL("image/png");
        link.download = "QR-vizitka.png";
        link.click();
        return;
    }


    alert("Avval QR kod yarating!");

});



shareBtn.addEventListener("click", async function () {

    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const email =
        document.getElementById("email").value.trim();


    if (name === "" && phone === "" && email === "") {

        alert("Avval QR kod yarating!");

        return;
    }


    const text =
`QR vizitka

Ism: ${name}
Telefon: ${phone}
Email: ${email}`;


    if (navigator.share) {

        try {

            await navigator.share({

                title: "QR vizitka",

                text: text

            });

        } catch (error) {

            console.log("Ulashish bekor qilindi");

        }

    } else {

        alert(
            "Bu brauzerda ulashish funksiyasi mavjud emas."
        );

    }

});