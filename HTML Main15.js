window.addEventListener("DOMContentLoaded", () => {
  const productsSection = document.getElementById("products");
  const cartSection = document.getElementById("cart");
  const checkoutSection = document.getElementById("checkout");
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  let cart = [];
  let total = 0;
  document.getElementById("btn-products").addEventListener("click", () => {
    showSection(productsSection);
  });
  document.getElementById("btn-cart").addEventListener("click", () => {
    showSection(cartSection);
  });
  document.getElementById("btn-checkout").addEventListener("click", () => {
    showSection(checkoutSection);
  });
  function showSection(section) {
    [productsSection, cartSection, checkoutSection].forEach(sec => sec.classList.remove("active"));
    section.classList.add("active");
  }
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", e => {
      const product = e.target.parentElement;
      const name = product.querySelector("h3").textContent;
      const priceText = product.querySelector("p").textContent;
      const price = parseInt(priceText.replace(/\D/g, ""));
      cart.push({ name, price });
      updateCart();
    });
  });
  function updateCart() {
    cartItems.innerHTML = "";
    total = 0;
    cart.forEach(item => {
      total += item.price;
      const li = document.createElement("li");
      li.textContent = `${item.name} - ${item.price} جنيه`;
      cartItems.appendChild(li);
    });
    totalDisplay.textContent = `الإجمالي: ${total} جنيه`;
  }
  const categories = ["الكترونيات", "ملابس", "إكسسوارات", "منزل"];
  console.log("الفئات المتاحة:", categories);
  document.getElementById("apply-discount").addEventListener("click", () => {
    const code = document.getElementById("discount-code").value.trim();
    if (code === "إندومي") {
      total *= 0.9;
      totalDisplay.textContent = `الإجمالي بعد الخصم: ${Math.round(total)} جنيه`;
      alert("تم تطبيق خصم 10%");
    } else {
      alert("كود الخصم غير صحيح");
    }
  });
});