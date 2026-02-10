function bookTicket() {
    let name = document.getElementById("name").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;

    if (!name || !from || !to || !date) {
        document.getElementById("result").innerText = "Please fill all fields!";
        return;
    }

    let message = `Tatkal Ticket Booked Successfully!
    Name: ${name}
    From: ${from}
    To: ${to}
    Date: ${date}`;

    document.getElementById("result").innerText = message;
}
