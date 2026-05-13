function showMessage() {
  alert("Welcome to Bookstore!");
}

// Function to handle "Add to Cart" notification
function addToCart(bookName) {
    alert(bookName + " has been added to your cart!");
}

// Function to filter books in the Search Bar
function filterBooks() {
    let input = document.getElementById('bookSearch').value.toLowerCase();
    let cards = document.getElementsByClassName('card');

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].getElementsByTagName('h3')[0].innerText.toLowerCase();
        if (title.includes(input)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// Ensure the Script is working
console.log("BookHaven JavaScript Loaded Successfully");