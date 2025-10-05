document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: "Product 1", price: 29.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 49.99 }
    ];

    let cart = JSON.parse(localStorage.getItem('product')) || [];

    const productlist = document.getElementById("product-list");
    const cartitems = document.getElementById("cart-items");
    const emptycartmessage = document.getElementById("empty-cart")
    const carttotalmessage = document.getElementById("cart-total");
    const totalpricedisplay = document.getElementById("total-price");
    const checkoutbtn = document.getElementById("checkout-btn");
     
    rendercart();

    products.forEach(product => {
        const productdiv = document.createElement('div');

        // productdiv.classList.add("product");
        productdiv.classList.add("bg-white", "shadow-md", "rounded-2xl", "p-4",
            "flex", "flex-col", "items-center", "text-center");

        productdiv.innerHTML = `
        <span class="text-lg font-semibold mb-2">${product.name} - ${product.price.toFixed(2)}</span>
        <button data-id ="${product.id}" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">Add to cart</button>`

        productlist.appendChild(productdiv);
    })

    productlist.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const productid = parseInt(e.target.getAttribute('data-id'))
            const product = products.find(p => p.id === productid)
            addtocart(product);
        }
    })

    function addtocart(product) {
        cart.push(product)
        saveproduct();
        rendercart();
    }

    function rendercart() {
        cartitems.innerText = "";
        let totalprice = 0

        if (cart.length > 0) {
            emptycartmessage.classList.add('hidden')
            carttotalmessage.classList.remove('hidden')
            carttotalmessage.classList.add('flex')
            cart.forEach((item, index) => {
                totalprice += item.price
                const cartitem = document.createElement('div')
                cartitem.classList.add("bg-white", "justify-between", "shadow-md", "rounded-2xl", "p-4",
                    "flex", "flex-row");
                totalpricedisplay.textContent = `${totalprice.toFixed(2)}`
                cartitem.innerHTML = `
              ${item.name} - $${item.price.toFixed(2)}
             <button data-id="${item.id}" class="remove-btn bg-green-600  hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">Remove Cart</button>`
                cartitems.appendChild(cartitem)
            })
        }
        else {
            emptycartmessage.classList.remove("hidden");

        }
    }
    checkoutbtn.addEventListener('click', () => {
        alert('All Items added to cart successfully')
    })

    cartitems.addEventListener('click', (e) => {
        if (e.target.classList.contains("remove-btn")) {
            e.target.parentElement.remove()

            const productid = parseInt(e.target.getAttribute("data-id"));
            const index = cart.findIndex(p => p.id === productid)


            if (index > -1) {
                cart.splice(index, 1);
            }

             saveproduct();
            // rendercart();
            updatetotalprice();
        }
    })

    function updatetotalprice() {

        let totalprice = 0;
        cart.forEach((item, index)=>{

            totalprice += item.price;
        })
        

        totalpricedisplay.textContent = `${totalprice.toFixed(2)}`

        if (cart.length === 0) {
            emptycartmessage.classList.remove("hidden");
            carttotalmessage.classList.add("hidden");
        } else {
            emptycartmessage.classList.add("hidden");
            carttotalmessage.classList.remove("hidden");
        }
    }

    function saveproduct(){
        localStorage.setItem('product',JSON.stringify(cart))
    }

});