// PRODUCT DATA WITH EXACT FILENAMES FROM YOUR FURNITURE FOLDER
const galleryData = [
    { id: 1, title: "Dining Table", category: "tables", image: "Dinning table.jpg", price: 7023000, desc: "Solid walnut dining table - Handcrafted heirloom quality" },
    { id: 2, title: "Extension Dining Table", category: "tables", image: "Extension dinning table.jpg", price: 9246300, desc: "Expandable dining table - Seats up to 12 guests" },
    { id: 3, title: "Farmhouse Table", category: "tables", image: "industrial farm house table.jpg", price: 5916300, desc: "Rustic oak with steel base - Industrial charm" },
    { id: 4, title: "Media Console", category: "tables", image: "modern media console.jpg", price: 3326300, desc: "Contemporary media console - Hidden cable management" },
    { id: 5, title: "Pedestal Side Table", category: "tables", image: "Pedestal side table.jpg", price: 1661300, desc: "Elegant turned wood table - Perfect accent piece" },
    { id: 6, title: "Console Table", category: "tables", image: "Console.jpg", price: 2586300, desc: "Sleek entryway console - Drawer storage included" },
    { id: 7, title: "Live Edge Table", category: "tables", image: "Live edge series.jpg", price: 10356300, desc: "Natural edge slab table - One-of-a-kind piece" },
    { id: 8, title: "Adirondack Chair", category: "seating", image: "Adirondack chair.jpg", price: 1291300, desc: "Classic outdoor comfort - Weather-resistant finish" },
    { id: 9, title: "Dining Chairs", category: "seating", image: "Chairs.jpg", price: 3326300, desc: "Set of 4 elegant chairs - Upholstered seats" },
    { id: 10, title: "Rocking Chair", category: "seating", image: "Rocking chair.jpg", price: 2031300, desc: "Hand-carved maple rocker - Smooth gliding motion" },
    { id: 11, title: "Corner Cabinet", category: "cabinetry", image: "Corner cabinet.jpg", price: 4806300, desc: "Space-saving corner storage - Glass display doors" },
    { id: 12, title: "Dresser with Mirror", category: "cabinetry", image: "Dresser with mirror.jpg", price: 7026300, desc: "Elegant bedroom set - Six spacious drawers" },
    { id: 13, title: "Kitchen Island", category: "cabinetry", image: "Kitchen island.jpg", price: 5916300, desc: "Functional kitchen workspace - Butcher block top" },
    { id: 14, title: "Library Bookcase", category: "cabinetry", image: "Library bookcase.jpg", price: 4436300, desc: "Floor-to-ceiling storage - Adjustable shelves" },
    { id: 15, title: "Nightstand", category: "cabinetry", image: "Nightstand.jpg", price: 1476300, desc: "Mid-century modern - Soft-close drawer" },
    { id: 16, title: "Chandelier", category: "lighting", image: "chandelior.jpg", price: 2771300, desc: "Elegant wooden chandelier - Hand-carved details" },
    { id: 17, title: "Cutting Boards", category: "decor", image: "Cutting boards.jpg", price: 329300, desc: "Set of 3 end-grain boards - Gift boxed" },
    { id: 18, title: "Wooden Tray", category: "decor", image: "wooden tray.jpg", price: 218300, desc: "Hand-carved serving tray - Perfect for entertaining" }
];

const collectionsData = [
    { id: 1, name: "Heritage Collection", desc: "Timeless pieces from premium hardwoods, passed down for generations.", image: "Dinning table.jpg", price: 7026300, tag: "Classic" },
    { id: 2, name: "Farmhouse Series", desc: "Rugged, durable family pieces built for daily life and lasting memories.", image: "industrial farm house table.jpg", price: 5916300, tag: "Rustic" },
    { id: 3, name: "Modern Living", desc: "Clean lines and contemporary design for today's sophisticated homes.", image: "modern media console.jpg", price: 3326300, tag: "Contemporary" },
    { id: 4, name: "Seating Gallery", desc: "Comfort meets craftsmanship in our curated seating collection.", image: "Chairs.jpg", price: 3326300, tag: "Seating" },
    { id: 5, name: "Bedroom Collection", desc: "Warmth and elegance for your personal sanctuary.", image: "Dresser with mirror.jpg", price: 7026300, tag: "Bedroom" },
    { id: 6, name: "Kitchen & Dining", desc: "Beautiful functional pieces for the heart of your home.", image: "Kitchen island.jpg", price: 5916300, tag: "Kitchen" },
    { id: 7, name: "Live Edge Series", desc: "Celebrating nature's organic forms with natural edges preserved.", image: "Live edge series.jpg", price: 10356300, tag: "Organic" },
    { id: 8, name: "Lighting Collection", desc: "Handcrafted ambient lighting that transforms any room.", image: "chandelior.jpg", price: 2771300, tag: "Lighting" }
];

// Auction items (premium pieces)
const auctionItems = [
    { id: 101, title: "Rare Walnut Live Edge Dining Table", image: "Live edge series.jpg", startingBid: 18500000, desc: "One-of-a-kind slab, 120 inches - Museum quality" },
    { id: 102, title: "Hand-Carved Mahogany Rocking Chair", image: "Rocking chair.jpg", startingBid: 5550000, desc: "Limited edition, signed by master craftsman" },
    { id: 103, title: "Vintage-inspired Secretary Desk", image: "Corner cabinet.jpg", startingBid: 9250000, desc: "Solid cherry with intricate inlay work" }
];

let cart = [];
let visibleGalleryCount = 12;
let currentFilter = "all";

function formatUGX(amount) { return "UGX " + amount.toLocaleString('en-US'); }

function saveCart() { localStorage.setItem("woodworkingCart", JSON.stringify(cart)); updateCartUI(); }
function loadCart() { const saved = localStorage.getItem("woodworkingCart"); if (saved) cart = JSON.parse(saved); updateCartUI(); }

function addToCart(product, type) {
    const existing = cart.find(i => i.id === product.id && i.type === type);
    if (existing) existing.quantity++;
    else cart.push({ ...product, type, quantity: 1 });
    saveCart();
    openCartSidebar();
}

function updateCartUI() {
    const cartCount = document.getElementById("cartCount");
    const cartItemsDiv = document.getElementById("cartItems");
    const cartTotalSpan = document.getElementById("cartTotal");
    if (cartCount) cartCount.innerText = cart.reduce((s,i)=>s+i.quantity,0);
    if (cartItemsDiv) {
        if (cart.length === 0) cartItemsDiv.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        else {
            cartItemsDiv.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.id}" data-type="${item.type}">
                    <img src="${item.image}" onerror="this.src='https://placehold.co/80x80/e8dfd6/8b6b4d?text=No+Image'">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${formatUGX(item.price)}</div>
                        <div class="cart-item-quantity">
                            <button class="qty-down" data-id="${item.id}" data-type="${item.type}">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-up" data-id="${item.id}" data-type="${item.type}">+</button>
                            <button class="remove-item" data-id="${item.id}" data-type="${item.type}"><i class="fas fa-trash-alt"></i></button>
                        </div>
                    </div>
                </div>
            `).join("");
            attachCartEvents();
        }
        const total = cart.reduce((s,i)=>s + i.price * i.quantity,0);
        if (cartTotalSpan) cartTotalSpan.innerText = formatUGX(total);
    }
}
function attachCartEvents() {
    document.querySelectorAll(".qty-up").forEach(btn => btn.addEventListener("click",e=>{let id=parseInt(btn.dataset.id),type=btn.dataset.type,item=cart.find(i=>i.id===id&&i.type===type);if(item){item.quantity++;saveCart();}}));
    document.querySelectorAll(".qty-down").forEach(btn=>btn.addEventListener("click",e=>{let id=parseInt(btn.dataset.id),type=btn.dataset.type,item=cart.find(i=>i.id===id&&i.type===type);if(item&&item.quantity>1){item.quantity--;saveCart();}else if(item&&item.quantity===1){cart=cart.filter(i=>!(i.id===id&&i.type===type));saveCart();}}));
    document.querySelectorAll(".remove-item").forEach(btn=>btn.addEventListener("click",e=>{let id=parseInt(btn.dataset.id),type=btn.dataset.type;cart=cart.filter(i=>!(i.id===id&&i.type===type));saveCart();}));
}
function openCartSidebar() { document.getElementById("cartSidebar").classList.add("open"); document.getElementById("cartOverlay").classList.add("active"); }
function closeCartSidebar() { document.getElementById("cartSidebar").classList.remove("open"); document.getElementById("cartOverlay").classList.remove("active"); }

function renderGallery(filter="all", limit=visibleGalleryCount) {
    const grid = document.getElementById("galleryGrid");
    if(!grid) return;
    let filtered = filter==="all"?[...galleryData]:galleryData.filter(i=>i.category===filter);
    let show = filtered.slice(0,limit);
    grid.innerHTML = show.map(item => `
        <div class="gallery-item">
            <img src="${item.image}" alt="${item.title}" onerror="this.src='https://placehold.co/600x450/e8dfd6/8b6b4d?text=${encodeURIComponent(item.title)}'">
            <div class="gallery-info">
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
                <div class="price">${formatUGX(item.price)}</div>
                <button class="add-to-cart-btn" data-id="${item.id}" data-type="gallery" data-title="${item.title}" data-price="${item.price}" data-image="${item.image}">Add to Cart</button>
            </div>
        </div>
    `).join("");
    attachAddToCartEvents();
    const loadMore = document.getElementById("loadMoreBtn");
    if(loadMore) loadMore.style.display = (filtered.length>limit && filter===currentFilter)?"block":"none";
}
function renderCollections() {
    const grid = document.getElementById("collectionsGrid");
    if(!grid) return;
    grid.innerHTML = collectionsData.map(col => `
        <div class="collection-card">
            <img src="${col.image}" onerror="this.src='https://placehold.co/600x450/e8dfd6/8b6b4d?text=${encodeURIComponent(col.name)}'">
            <div class="collection-body">
                <span class="collection-tag">${col.tag}</span>
                <h3>${col.name}</h3>
                <p>${col.desc}</p>
                <div class="collection-price">${formatUGX(col.price)}</div>
                <button class="add-to-cart-btn" data-id="${col.id}" data-type="collection" data-title="${col.name}" data-price="${col.price}" data-image="${col.image}">Add to Cart</button>
            </div>
        </div>
    `).join("");
    attachAddToCartEvents();
}
function renderAuctions() {
    const grid = document.getElementById("auctionsGrid");
    if(!grid) return;
    grid.innerHTML = auctionItems.map(item => `
        <div class="auction-card">
            <img src="${item.image}" onerror="this.src='https://placehold.co/600x450/e8dfd6/8b6b4d?text=${encodeURIComponent(item.title)}'">
            <div class="card-content">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
                <div class="starting-bid">Starting bid: ${formatUGX(item.startingBid)}</div>
                <button class="book-auction-btn" data-title="${item.title}">📅 Book Auction</button>
            </div>
        </div>
    `).join("");
    document.querySelectorAll(".book-auction-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const title = btn.dataset.title;
            document.getElementById("auctionItemDisplay").innerHTML = `<strong>Item:</strong> ${title}`;
            document.getElementById("auctionItem").value = title;
            document.getElementById("auctionModal").style.display = "block";
        });
    });
}
function attachAddToCartEvents() {
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
        btn.removeEventListener("click", handleAdd);
        btn.addEventListener("click", handleAdd);
    });
}
function handleAdd(e) {
    const btn = e.currentTarget;
    addToCart({ id: parseInt(btn.dataset.id), title: btn.dataset.title, price: parseFloat(btn.dataset.price), image: btn.dataset.image }, btn.dataset.type);
}
function populateAuctionSelect() {
    const select = document.getElementById("bookingItemSelect");
    if(select) {
        select.innerHTML = '<option value="">Select item of interest</option>' + auctionItems.map(i=>`<option value="${i.title}">${i.title} (Starting ${formatUGX(i.startingBid)})</option>`).join('');
    }
}
// Filters
function setupFilters() {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            visibleGalleryCount = 12;
            renderGallery(currentFilter, visibleGalleryCount);
        });
    });
}
function setupLoadMore() {
    const btn = document.querySelector("#loadMoreBtn button");
    if(btn) btn.addEventListener("click", ()=>{ visibleGalleryCount+=8; renderGallery(currentFilter, visibleGalleryCount); });
}
// Mobile menu
function setupMobileMenu() {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.querySelector(".nav-links");
    if(mobileBtn && navLinks) {
        mobileBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = mobileBtn.querySelector("i");
            if(icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        });
    }
}
function setupCartUI() {
    document.getElementById("cartIconBtn")?.addEventListener("click", openCartSidebar);
    document.getElementById("closeCartBtn")?.addEventListener("click", closeCartSidebar);
    document.getElementById("cartOverlay")?.addEventListener("click", closeCartSidebar);
    document.getElementById("checkoutBtn")?.addEventListener("click", () => {
        if(cart.length===0) alert("Your cart is empty. Add some beautiful furniture first!");
        else alert(`Order placed successfully!\nTotal: ${formatUGX(cart.reduce((s,i)=>s+i.price*i.quantity,0))}\n\nA craftsman from Derick and Son's will contact you within 24 hours to confirm your order.`);
    });
}
// Auction booking modal
function setupAuctionModal() {
    const modal = document.getElementById("auctionModal");
    const closeSpan = document.querySelector(".modal-close");
    const form = document.getElementById("auctionForm");
    if(closeSpan) closeSpan.addEventListener("click", ()=>modal.style.display="none");
    window.addEventListener("click", (e)=>{if(e.target===modal) modal.style.display="none";});
    if(form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("auctionName").value;
            const email = document.getElementById("auctionEmail").value;
            const item = document.getElementById("auctionItem").value;
            const date = document.getElementById("auctionDate").value;
            alert(`✓ Auction booked successfully!\n\nName: ${name}\nEmail: ${email}\nItem: ${item}\nDate: ${date}\n\nWe will send you auction details via email.`);
            modal.style.display = "none";
            form.reset();
        });
    }
    document.getElementById("bookAuctionBtn")?.addEventListener("click", () => {
        const name = document.getElementById("bookingName").value;
        const email = document.getElementById("bookingEmail").value;
        const item = document.getElementById("bookingItemSelect").value;
        const date = document.getElementById("bookingDate").value;
        if(!name || !email || !item || !date) { alert("Please fill in all fields: Name, Email, Item, and Date."); return; }
        alert(`✓ Auction appointment confirmed!\n\nName: ${name}\nEmail: ${email}\nItem: ${item}\nDate: ${date}\n\nWe will contact you with auction instructions.`);
        document.getElementById("bookingName").value = "";
        document.getElementById("bookingEmail").value = "";
        document.getElementById("bookingPhone").value = "";
        document.getElementById("bookingItemSelect").value = "";
        document.getElementById("bookingDate").value = "";
    });
}
// Contact form and newsletter
document.getElementById("contactForm")?.addEventListener("submit", (e)=>{e.preventDefault(); alert("✓ Message sent successfully! We'll respond within 24 hours."); e.target.reset();});
document.getElementById("inquireBtn")?.addEventListener("click", ()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}));
document.querySelector(".newsletter-group button")?.addEventListener("click", ()=>{let inp=document.querySelector(".newsletter-group input"); if(inp && inp.value.includes("@")){alert("✓ Subscribed successfully! Check your inbox for 10% off."); inp.value="";} else alert("Please enter a valid email address.");});
function updateFilterCounts() {
    document.querySelectorAll(".filter-btn").forEach(btn=>{
        let filter=btn.dataset.filter;
        let count=filter==="all"?galleryData.length:galleryData.filter(i=>i.category===filter).length;
        btn.innerText = `${btn.innerText.split("(")[0].trim()} (${count})`;
    });
}
// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener("click",function(e){
        let targetId = this.getAttribute("href").substring(1);
        let target = document.getElementById(targetId);
        if(target){e.preventDefault(); target.scrollIntoView({behavior:"smooth"}); document.querySelector(".nav-links")?.classList.remove("active");}
    });
});
document.addEventListener("DOMContentLoaded", () => {
    console.log("Website loaded - looking for images in FURNITURE folder");
    loadCart();
    renderGallery("all",12);
    renderCollections();
    renderAuctions();
    setupFilters();
    setupLoadMore();
    setupMobileMenu();
    setupCartUI();
    setupAuctionModal();
    populateAuctionSelect();
    updateFilterCounts();
});