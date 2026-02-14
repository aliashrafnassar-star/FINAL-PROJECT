let cartCount = 0;
const cartBadge = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartBadge.innerText = cartCount;
        
        // Simple visual feedback
        button.innerText = "Added!";
        button.classList.replace('btn-dark', 'btn-success');
        
        setTimeout(() => {
            button.innerText = "Add to Cart";
            button.classList.replace('btn-success', 'btn-dark');
        }, 1000);
    });
});