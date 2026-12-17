function sendBooking() {
    const cut = document.querySelector('input[name="cut"]:checked');
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;
    const name = document.getElementById("customerName").value.trim();

    if (!cut || !date || !time || !name) {
        alert("Prosim, izpolni vse podatke!");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Izberi veljaven datum!");
        return;
    }

    const message =
`Živjo Žiga! Rad bi se naročil.

Ime: ${name}
Frizura: ${cut.value}
Datum: ${date}
Ura: ${time}

Hvala!`;

    // Kopiraj pripravljeno naročilo
    navigator.clipboard.writeText(message)
        .then(() => {
            alert("Naročilo je kopirano! Odpri Snapchat in ga prilepi v chat z @zigica44.");
            window.open("https://www.snapchat.com/add/zigica44", "_blank");
        })
        .catch(() => {
            alert("Kopiranje ni uspelo. Poskusi odpreti stran prek Live Server.");
        });
}