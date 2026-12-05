// Change this value when your selling price is final. Keep null to show "Price to be announced".
const PRODUCT_PRICE = null;
const PRODUCT_NAME = "The Classic Chili Garlic — Original";
let quantity = 1;
let cartQuantity = 0;

const $ = (id) => document.getElementById(id);
const money = (value) => new Intl.NumberFormat("en-PH", {style:"currency",currency:"PHP"}).format(value);

function updatePrice() {
  $("priceDisplay").textContent = PRODUCT_PRICE === null ? "Price to be announced" : money(PRODUCT_PRICE);
  $("subtotal").textContent = PRODUCT_PRICE === null ? "To be confirmed" : money(PRODUCT_PRICE * cartQuantity);
}
function updateCart() {
  $("cartCount").textContent = cartQuantity;
  $("drawerCount").textContent = `(${cartQuantity})`;
  if (!cartQuantity) {
    $("cartItems").innerHTML = '<div class="empty-cart">Your bag is waiting for something good.<br><a href="#shop" id="continueShopping">DISCOVER THE CLASSIC →</a></div>';
  } else {
    $("cartItems").innerHTML = `<div class="cart-line"><img src="assets/classic-product-light.webp" alt=""><div><h4>${PRODUCT_NAME}</h4><p>Quantity: ${cartQuantity}</p><button class="remove-item" id="removeItem">REMOVE</button></div></div>`;
    $("removeItem").addEventListener("click", () => { cartQuantity = 0; updateCart(); });
  }
  updatePrice();
}
function openCart(){ $("cartDrawer").classList.add("open"); $("overlay").classList.add("show"); }
function closeCart(){ $("cartDrawer").classList.remove("open"); $("overlay").classList.remove("show"); }
$("minus").addEventListener("click",()=>{quantity=Math.max(1,quantity-1);$("quantity").textContent=quantity;});
$("plus").addEventListener("click",()=>{quantity=Math.min(99,quantity+1);$("quantity").textContent=quantity;});
$("addToCart").addEventListener("click",()=>{cartQuantity+=quantity;updateCart();openCart();});
$("openCart").addEventListener("click",openCart);
$("closeCart").addEventListener("click",closeCart);
$("overlay").addEventListener("click",closeCart);
$("continueShopping")?.addEventListener("click",closeCart);
document.querySelectorAll(".thumb").forEach(btn=>btn.addEventListener("click",()=>{
  $("mainPhoto").src=btn.dataset.image;
  document.querySelectorAll(".thumb").forEach(t=>t.classList.remove("active"));
  btn.classList.add("active");
}));
$("menuToggle").addEventListener("click",()=> $("nav").classList.toggle("show"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=> $("nav").classList.remove("show")));
$("checkout").addEventListener("click",()=>{
  if(!cartQuantity){closeCart();return;}
  $("orderModal").classList.add("show");
});
$("closeModal").addEventListener("click",()=>$("orderModal").classList.remove("show"));
$("orderModal").addEventListener("click",e=>{if(e.target===$("orderModal"))$("orderModal").classList.remove("show");});
$("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  const total=PRODUCT_PRICE===null?"To be confirmed":money(PRODUCT_PRICE*cartQuantity);
  const summary=`THE CLASSIC CHILI GARLIC — ORDER REQUEST\n\nProduct: ${PRODUCT_NAME}\nQuantity: ${cartQuantity}\nSubtotal: ${total}\n\nCustomer: ${data.get("name")}\nContact: ${data.get("phone")}\nDelivery address: ${data.get("address")}\n\nPlease confirm availability, final price, and delivery fee. Thank you!`;
  $("orderSummary").value=summary;
  $("orderResult").hidden=false;
  $("orderForm").hidden=true;
});
$("copyOrder").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText($("orderSummary").value);$("copyFeedback").textContent="Copied! You can now paste and send your order.";}
  catch{ $("orderSummary").select();document.execCommand("copy");$("copyFeedback").textContent="Order summary selected. Copy it to send.";}
});
updateCart();
