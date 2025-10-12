const { jsPDF } = window.jspdf;

const seats = document.querySelectorAll('.a, .vip, .b, .c');
const selectedChairDisplay = document.querySelector('.selectedChair');
const priceDisplay = document.querySelector('.price');
const adminPanel = document.querySelector('.CenterInfoPage');
const overlay = document.querySelector('.overlay');

function openAdminPanel() {
    adminPanel.style.display = 'block';
    overlay.style.display = 'block';
}

function closeAdminPanel() {
    adminPanel.style.display = 'none';
    overlay.style.display = 'none';
}

overlay.addEventListener('click', closeAdminPanel);

function saveInfo() {
    const showName = document.querySelector('#show_name').value;
    const showTimeInput = document.querySelector('#show_time').value;
    const vipPrice = Number(document.querySelector('#Vip_price').value);
    const aPrice = Number(document.querySelector('#A_price').value);
    const bPrice = Number(document.querySelector('#B_price').value);
    const cPrice = Number(document.querySelector('#C_price').value);

    if (showName) {
        document.querySelector('.ShowNameText').textContent = showName;
    }
    if (showTimeInput) {
 
        const date = new Date(showTimeInput);
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        document.querySelector('.ShowTimeText').textContent = `${hours}:${minutes}`;
    }

    seatPrices.vip = vipPrice || seatPrices.vip;
    seatPrices.a = aPrice || seatPrices.a;
    seatPrices.b = bPrice || seatPrices.b;
    seatPrices.c = cPrice || seatPrices.c;
    

    recalculateTotalPrice();
    updateDisplay();

    closeAdminPanel();
}

const seatPrices = {
    vip: 15,
    a: 12,
    b: 8,
    c: 5
};

let selectedSeats = [];
let totalPrice = 0;

seats.forEach(seat => {
    seat.addEventListener('click', () => {
        toggleSeatSelection(seat);
    });
});

function toggleSeatSelection(seat) {
    const seatCategory = seat.classList[0];
    const seatPrice = seatPrices[seatCategory];
    const seatName = seat.innerText;

    const isSelected = selectedSeats.includes(seatName);

    if (isSelected) {
        totalPrice -= seatPrice;
        selectedSeats = selectedSeats.filter(s => s !== seatName);
        seat.style.backgroundColor = '#f9f9f9'; 
        seat.style.color = '#333'; 
    } else {
        
        totalPrice += seatPrice;
        selectedSeats.push(seatName);
        seat.style.backgroundColor = '#A52A2A'; 
        seat.style.color = '#ffffff'; 
    }

    updateDisplay();
}

function recalculateTotalPrice() {
    totalPrice = 0;
    selectedSeats.forEach(seatName => {
        const seatElement = Array.from(seats).find(s => s.innerText === seatName);
        if (seatElement) {
            const seatCategory = seatElement.classList[0];
            totalPrice += seatPrices[seatCategory];
        }
    });
}

function updateDisplay() {
    selectedChairDisplay.innerText = `Selected Seat(s): ${selectedSeats.join(', ')}`;
    priceDisplay.innerText = `Total Amount = ${totalPrice} $`;
}

function generateInvoice() {
    if (selectedSeats.length === 0) {
        alert("Please select a seat first!");
        return;
    }
    const showName = document.querySelector('.ShowNameText').textContent;
    const showTime = document.querySelector('.ShowTimeText').textContent;
    
    const pdf = new jsPDF();

    pdf.setFontSize(22);
    pdf.text("Ticket Information", 20, 20);

    pdf.setFontSize(14);
    pdf.text(`${showName} -- ${showTime}`, 20, 35);

    pdf.setFontSize(18);
    pdf.text("Selected Seats", 20, 55);

    let yPosition = 70;
    const lineSpacing = 10;

    pdf.setFontSize(12);
    selectedSeats.forEach(seat => {
        let price;
        if (seat.includes('Vip')) {
            price = seatPrices.vip;
        } else if (seat.includes('A')) {
            price = seatPrices.a;
        } else if (seat.includes('B')) {
            price = seatPrices.b;
        } else if (seat.includes('C')) {
            price = seatPrices.c;
        }
        pdf.text(`${seat} : ${price} $`, 20, yPosition);
        yPosition += lineSpacing;
    });

    yPosition += 15;
    pdf.setFontSize(18);
    pdf.text(`Total Amount : ${totalPrice} $`, 200, yPosition, { align: 'right' });

    pdf.save("ticket.pdf");
}
