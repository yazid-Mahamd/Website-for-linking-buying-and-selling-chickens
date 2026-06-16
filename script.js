function login() {
  const name = document.getElementById('username').value;
  const type = document.getElementById('userType').value;

  const user = { name, type };
  localStorage.setItem('currentUser', JSON.stringify(user));

  showDashboard(user);
}

function logout() {
  localStorage.removeItem('currentUser');
  location.reload();
}

function showDashboard(user) {
  document.getElementById('authSection').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';

  document.getElementById('userInfo').innerText = `الاسم: ${user.name} | النوع: ${user.type}`;

  loadProducts();
  loadComments();
}

function addProduct() {
  const title = document.getElementById('productTitle').value;
  const price = document.getElementById('productPrice').value;
  const details = document.getElementById('productDetails').value;
  const imageInput = document.getElementById('productImage');
  const reader = new FileReader();

  reader.onload = function () {
    const imageData = reader.result;
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const newProduct = { title, price, details, imageData, owner: currentUser.name };
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    loadProducts();
  };

  if (imageInput.files[0]) reader.readAsDataURL(imageInput.files[0]);
}

function loadProducts() {
  const container = document.getElementById('myProducts');
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  container.innerHTML = '';

  products.filter(p => p.owner === currentUser.name).forEach(p => {
    container.innerHTML += `
      <div>
        <h4>${p.title} - ${p.price} جنيه</h4>
        <p>${p.details}</p>
        <img src="${p.imageData}">
      </div>
    `;
  });
}

function addComment() {
  const text = document.getElementById('commentText').value;
  const rating = document.getElementById('rating').value;
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const comments = JSON.parse(localStorage.getItem('comments') || '[]');
  comments.push({ user: currentUser.name, text, rating });
  localStorage.setItem('comments', JSON.stringify(comments));
  loadComments();
}

function loadComments() {
  const container = document.getElementById('commentsSection');
  const comments = JSON.parse(localStorage.getItem('comments') || '[]');
  container.innerHTML = '';

  comments.forEach(c => {
    container.innerHTML += `<p><strong>${c.user}</strong>: ${c.text} ${c.rating}</p>`;
  });
}

window.onload = () => {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (user) showDashboard(user);
};
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = {
    name: document.getElementById("name").value,
    userType: document.getElementById("userType").value,
    phone: document.getElementById("phone").value,
    password: document.getElementById("password").value,
  };
  localStorage.setItem("user", JSON.stringify(user));
  alert("تم تسجيل الحساب بنجاح!");
});
