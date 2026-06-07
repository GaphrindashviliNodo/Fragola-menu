// ==========================================================================
// 1. საწყისი მონაცემები (15 ქარდი, 5 კატეგორია)
// ==========================================================================
const defaultProducts = [
    { id: 1, name: "ესპრესო მაკიატო", category: "ყავა", price: 4.5, img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=500", desc: "ნამდვილი იტალიური ესპრესო რძის ნაზი ქაფით." },
    { id: 2, name: "კაპუჩინო ფრაგოლა", category: "ყავა", price: 6.0, img: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=500", desc: "კლასიკური კაპუჩინო მარწყვის სიროფითა და შოკოლადის ნამცეცებით." },
    { id: 3, name: "ცივი ლატე კარამელი", category: "ყავა", price: 6.5, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=500", desc: "გამაგრილებელი ყავა კარამელის ტკბილი ნოტებით." },
    { id: 4, name: "ველური კენკრის სმუზი", category: "ცივი სასმელები", price: 8.0, img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=500", desc: "ახალი მარწყვი, მაყვალი და მოცვი ნატურალური იოგურტით." },
    { id: 5, name: "კლასიკური მოხიტო", category: "ცივი სასმელები", price: 7.5, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500", desc: "ლაიმი, პიტნა, მინერალური წყალი და ბევრი ყინული." },
    { id: 6, name: "მარწყვის ლიმონათი", category: "ცივი სასმელები", price: 7.0, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500", desc: "სახლში მომზადებული ლიმონათი ახალი ფრაგოლას პიურეთი." },
    { id: 7, name: "ტირამისუ ორიგინალი", category: "დესერტები", price: 9.0, img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=500", desc: "იტალიური მასკარპონე, სავოიარდის ბისკვიტები და ძლიერი ესპრესო." },
    { id: 8, name: "მარწყვის ჩიზქეიქი", category: "დესერტები", price: 9.5, img: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?q=80&w=500", desc: "ნაზი ნიუ-იორკ ჩიზქეიქი ფრაგოლას ტკბილი ტოპინგით." },
    { id: 9, name: "შოკოლადის ფონდანი", category: "დესერტები", price: 8.5, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=500", desc: "ცხელი შოკოლადის გული ვანილის ნაყინთან ერთად." },
    { id: 10, name: "პასტა კარბონარა", category: "პასტა", price: 14.0, img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=500", desc: "სპაგეტი, გუანჩალე, კვერცხის გული და პეკორინო რომანო." },
    { id: 11, name: "პენე არაბიატა", category: "პასტა", price: 12.0, img: "https://images.unsplash.com/photo-1563379971899-660589a01cf3?q=80&w=500", desc: "ცხარე ტომატის სოუსი ნიორითა და ჩილით." },
    { id: 12, name: "ფეტუჩინი ალფრედო", category: "პასტა", price: 15.0, img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=500", desc: "ნაღების სოუსი, ქათმის ფილე და პარმეზანი." },
    { id: 13, name: "პიცა მარგარიტა", category: "პოპულარული", price: 13.0, img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500", desc: "სან მარცანოს ტომატი, მოცარელა და ახალი ბაზილიკი." },
    { id: 14, name: "ცეზარი ქათმით", category: "პოპულარული", price: 11.5, img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=500", desc: "კლასიკური ცეზარი საფირმო სოუსითა და კრუტონებით." },
    { id: 15, name: "კრუასანი მარწყვის კრემით", category: "პოპულარული", price: 5.0, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=500", desc: "ფრანგული ფენოვანი ცომი კენკროვანი შიგთავსით." }
];

// პროდუქტების წამოღება LocalStorage-დან
let products = JSON.parse(localStorage.getItem('fragola_menu')) || defaultProducts;
if(!localStorage.getItem('fragola_menu')) {
    localStorage.setItem('fragola_menu', JSON.stringify(products));
}

// ==========================================================================
// 2. DOM ელემენტების ინიციალიზაცია (აქ მხოლოდ არსებული ID-ებია!)
// ==========================================================================
const menuGrid = document.getElementById('menu-grid');
const categoriesContainer = document.getElementById('categories-container');
const searchInput = document.getElementById('search-input');
const adminModal = document.getElementById('admin-modal');
const closeModal = document.getElementById('close-modal');
const addForm = document.getElementById('add-product-form');
const adminItemsList = document.getElementById('admin-items-list');
const secretLogo = document.getElementById('secret-logo');

let currentCategory = "ყველა";


// ახალი ელემენტები კალათისთვის და რულეტკისთვის
const floatingCart = document.getElementById('floating-cart');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart-btn');
const rouletteBtn = document.getElementById('roulette-btn');

let cart = []; // კალათის ცარიელი მასივი

// ==========================================================================
// 3. მენიუს რენდერი
// ==========================================================================
function renderMenu() {
    menuGrid.innerHTML = "";
    
    const filtered = products.filter(p => {
        const matchesCategory = currentCategory === "ყველა" || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchInput.value.toLowerCase()) || 
                              p.desc.toLowerCase().includes(searchInput.value.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if(filtered.length === 0) {
        menuGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:var(--text-muted);">პროდუქტი ვერ მოიძებნა...</p>`;
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <div class="card-img-container">
                <img src="${p.img}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500'">
                <span class="card-badge">${p.category}</span>
            </div>
            <div class="card-info">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div class="card-footer">
                    <span class="price">${p.price.toFixed(2)} ₾</span>
                    <button class="btn-primary" onclick="triggerCatchEffect('${p.name}')"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });

    setupScrollAnimation();
}

// ==========================================================================
// 4. კატეგორიების რენდერი
// ==========================================================================
function renderCategories() {
    const categories = ["ყველა", ...new Set(defaultProducts.map(p => p.category))];
    categoriesContainer.innerHTML = "";
    
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.classList.add('category-btn');
        if(cat === currentCategory) btn.classList.add('active');
        btn.innerText = cat;
        
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = cat;
            renderMenu();
        });
        
        categoriesContainer.appendChild(btn);
    });
}

// ==========================================================================
// 5. 🪄 Catch ეფექტი
// ==========================================================================
// window.triggerCatchEffect = function(productName) {
//     alert(`🍓 Fragola-ს არჩევანი: "${productName}" დაემატა თქვენს კალათაში!`);
// };

// ==========================================================================
// 🪄 5. კალათის (Order Simulator) და რულეტკის ფუნქციონალი
// ==========================================================================

// ახალი, მუშა Catch ეფექტი: ამატებს კერძს კალათაში
window.triggerCatchEffect = function(productName) {
    // ვპოულობთ პროდუქტს სახელით ჩვენს ბაზაში
    const product = products.find(p => p.name === productName);
    if (!product) return;

    cart.push(product);
    updateCartUI();

    // მიკრო-ანიმაცია: ღილაკზე დაჭერისას კალათა მცირედით „შეიჯაყჯაყებს“ ყურადღების მისაქცევად
    floatingCart.style.transform = 'scale(1.08)';
    setTimeout(() => { floatingCart.style.transform = 'scale(1)'; }, 2000);
};

// კალათის ვიზუალის განახლება
function updateCartUI() {
    if (cart.length > 0) {
        floatingCart.classList.add('active');
        
        // ვითვლით ჯამურ ფასს
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        
        cartCount.innerText = `${cart.length} პროდუქტი`;
        cartTotal.innerText = `ჯამი: ${total.toFixed(2)} ₾`;
    } else {
        floatingCart.classList.remove('active');
    }
}

// კალათის სრულიად გასუფთავება
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        cart = [];
        updateCartUI();
    });
}

// ==========================================================================
// 🎰 3-რაუნდიანი ბედის ბორბლის (Lucky Wheel) სისტემა
// ==========================================================================

const wheelModal = document.getElementById('wheel-modal');
const closeWheelModal = document.getElementById('close-wheel-modal');
const spinBtn = document.getElementById('spin-btn');
const wheelCanvas = document.getElementById('wheel-canvas');
const ctx = wheelCanvas.getContext('2d');

// შედეგების ველები
const resDrink = document.getElementById('res-drink');
const resMain = document.getElementById('res-main');
const resDessert = document.getElementById('res-dessert');
const wheelStatus = document.getElementById('wheel-status');
const addComboBtn = document.getElementById('add-combo-btn');

let wheelRound = 1; // იწყება პირველი რაუნდით
let currentRoundProducts = [];
let comboSelection = { drink: null, main: null, dessert: null };
let currentRotation = 0;

// რულეტკის მთავარ ღილაკზე დაჭერა – მოდალის გახსნა
document.getElementById('roulette-btn').addEventListener('click', () => {
    wheelModal.classList.add('active');
    resetWheelGame();
});

closeWheelModal.addEventListener('click', () => wheelModal.classList.remove('active'));

// თამაშის საწყის ეტაპზე დაბრუნება/მომზადება
function resetWheelGame() {
    wheelRound = 1;
    comboSelection = { drink: null, main: null, dessert: null };
    resDrink.innerText = "-"; resMain.innerText = "-"; resDessert.innerText = "-";
    addComboBtn.style.display = 'none';
    spinBtn.disabled = false;
    spinBtn.innerText = "დაატრიალე ბორბალი!";
    prepareRound();
}

// რაუნდის მიხედვით პროდუქტების გაფილტვრა და ბორბლის დახატვა
function prepareRound() {
    if (wheelRound === 1) {
        wheelStatus.innerText = "რაუნდი 1: ავირჩიოთ სასმელი 🍹";
        currentRoundProducts = products.filter(p => p.category === "ყავა" || p.category === "ცივი სასმელები");
    } else if (wheelRound === 2) {
        wheelStatus.innerText = "რაუნდი 2: ძირითადი კერძი 🍝";
        currentRoundProducts = products.filter(p => p.category === "პასტა" || p.category === "პოპულარული");
    } else if (wheelRound === 3) {
        wheelStatus.innerText = "რაუნდი 3: დესერტის დროა 🍰";
        currentRoundProducts = products.filter(p => p.category === "დესერტები");
    }
    
    // ავიღოთ მაქსიმუმ 6 პროდუქტი, რომ ბორბალზე ტექსტები კარგად ჩაეტიოს
    currentRoundProducts = currentRoundProducts.slice(0, 6);
    drawWheel();
}

// ბორბლის დახატვა Canvas-ზე
function drawWheel() {
    const numSegments = currentRoundProducts.length;
    const angle = (2 * Math.PI) / numSegments;
    ctx.clearRect(0, 0, 300, 300);

    // ფერების პალიტრა სექტორებისთვის (მარწყვისფერი, კრემისფერი, ნაცრისფერი ტონები)
    const colors = ["#ff3366", "#2d2d2d", "#ff5e62", "#4a4a4a", "#ff8e91", "#757575"];

    for (let i = 0; i < numSegments; i++) {
        ctx.beginPath();
        ctx.moveTo(150, 150);
        ctx.arc(150, 150, 150, i * angle, (i + 1) * angle);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.stroke();

        // ტექსტის დაწერა სექტორში
        ctx.save();
        ctx.translate(150, 150);
        ctx.rotate(i * angle + angle / 2);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px 'Fira GO'";
        ctx.textAlign = "right";
        
        // ტექსტის შემოკლება, თუ ძალიან გრძელია
        let name = currentRoundProducts[i].name;
        if(name.length > 15) name = name.substring(0, 13) + "..";
        
        ctx.fillText(name, 130, 5);
        ctx.restore();
    }
}

// დატრიალების მთავარი ლოგიკა
spinBtn.addEventListener('click', () => {
    spinBtn.disabled = true;
    
    const numSegments = currentRoundProducts.length;
    const segmentAngle = 360 / numSegments;
    
    // შემთხვევითი დატრიალების კუთხე (მინიმუმ 5 სრული ბრუნი + შემთხვევითი კუთხე)
    const randomSpin = Math.floor(Math.random() * 360);
    currentRotation += 1800 + randomSpin; // 1800 გრადუსი არის 5 სრული წრე
    
    wheelCanvas.style.transform = `rotate(${currentRotation}deg)`;

    // ველოდებით ანიმაციის დასრულებას (4 წამი CSS-ში რაც გვიწერია)
    setTimeout(() => {
        // იმის გაგება, თუ რომელი სექტორი აღმოჩნდა ისართან (ზემოთ, ანუ 270 გრადუსზე)
        const actualDegrees = (currentRotation % 360);
        const index = Math.floor(((360 - actualDegrees + 270) % 360) / segmentAngle) % numSegments;
        const selectedProduct = currentRoundProducts[index];

        // რაუნდების მიხედვით შედეგის ჩაწერა
        if (wheelRound === 1) {
            comboSelection.drink = selectedProduct;
            resDrink.innerText = selectedProduct.name;
            wheelRound = 2;
            spinBtn.disabled = false;
            prepareRound();
        } else if (wheelRound === 2) {
            comboSelection.main = selectedProduct;
            resMain.innerText = selectedProduct.name;
            wheelRound = 3;
            spinBtn.disabled = false;
            prepareRound();
        } else if (wheelRound === 3) {
            comboSelection.dessert = selectedProduct;
            resDessert.innerText = selectedProduct.name;
            
            // თამაშის დასასრული
            wheelStatus.innerText = "🎉 თქვენი მენიუ მზადაა!";
            spinBtn.innerText = "კომბო შედგა!";
            addComboBtn.style.display = 'block';
        }
    }, 4000);
});

// სამივე პროდუქტის ერთად დამატება კალათაში
if (addComboBtn) {
    addComboBtn.addEventListener('click', () => {
        if(comboSelection.drink) cart.push(comboSelection.drink);
        if(comboSelection.main) cart.push(comboSelection.main);
        if(comboSelection.dessert) cart.push(comboSelection.dessert);
        
        updateCartUI(); // კალათის ვიზუალის განახლება
        wheelModal.classList.remove('active');
        alert("🍓 სამივე პროდუქტი წარმატებით დაემატა თქვენს შეკვეთაში!");
    });
}

// ==========================================================================
// 6. 🚀 სქროლვის ანიმაცია (Intersection Observer)
// ==========================================================================
function setupScrollAnimation() {
    const cards = document.querySelectorAll('.menu-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

searchInput.addEventListener('input', renderMenu);

// ==========================================================================
// 7. 🔐 საიდუმლო პანელის ლოგიკა (5 დაწკაპუნება)
// ==========================================================================
let clickCount = 0;
let clickTimeout;

function openAdminPanelWithAuth() {
    const password = prompt("შეიყვანეთ მენეჯერის საიდუმლო კოდი:");
    if (password === "Fragola2026") {
        adminModal.classList.add('active');
        renderAdminItems();
    } else if (password !== null) {
        alert("❌ კოდი არასწორია! წვდომა უარყოფილია.");
    }
}

// ვუსმენთ ლოგოზე დაჭერას
if (secretLogo) {
    secretLogo.style.cursor = 'pointer'; // მივცეთ კურსორის იერი, რომ მივხვდეთ კლიკებადია
    secretLogo.addEventListener('click', () => {
        clickCount++;
        console.log(`ლოგოზე დაჭერა ნომერი: ${clickCount}`); // ბრაუზერის კონსოლში გამოსაჩენად
        
        clearTimeout(clickTimeout);
        clickTimeout = setTimeout(() => { 
            clickCount = 0; 
            console.log("დაჭერების ტაიმერი განულდა.");
        }, 2000); // მენეჯერმა 2 წამში უნდა მოასწროს 5-ჯერ დაჭერა

        if (clickCount === 5) {
            clickCount = 0;
            openAdminPanelWithAuth();
        }
    });
}

// მოდალის დახურვა
if (closeModal) {
    closeModal.addEventListener('click', () => adminModal.classList.remove('active'));
}
window.addEventListener('click', (e) => { 
    if(e.target === adminModal) adminModal.classList.remove('active'); 
});

// პროდუქტის დამატება ფორმიდან
addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newProd = {
        id: Date.now(),
        name: document.getElementById('prod-name').value,
        category: document.getElementById('prod-category').value,
        price: parseFloat(document.getElementById('prod-price').value),
        img: document.getElementById('prod-img').value,
        desc: document.getElementById('prod-desc').value
    };

    products.push(newProd);
    localStorage.setItem('fragola_menu', JSON.stringify(products));
    renderMenu();
    renderAdminItems();
    addForm.reset();
    adminModal.classList.remove('active');
    alert("პროდუქტი წარმატებით დაემატა მენიუში!");
});

// ადმინში პროდუქტების სია წასაშლელად
function renderAdminItems() {
    adminItemsList.innerHTML = "";
    products.forEach(p => {
        const row = document.createElement('div');
        row.classList.add('admin-item-row');
        row.innerHTML = `
            <span>${p.name} - ${p.price}₾</span>
            <button class="delete-btn" onclick="deleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button>
        `;
        adminItemsList.appendChild(row);
    });
}

window.deleteProduct = function(id) {
    if(confirm("ნამდვილად გსურთ ამ პროდუქტის წაშლა?")) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('fragola_menu', JSON.stringify(products));
        renderMenu();
        renderAdminItems();
    }
};

// აპლიკაციის სტარტი
renderCategories();
renderMenu();


// ==========================================================================
// 🔄 Smart Hidden Header (ჰედერის დამალვა ჩამოსქროლვისას)
// ==========================================================================
let lastScrollTop = 0;
const headerElement = document.querySelector('header');

window.addEventListener('scroll', () => {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    // თუ მომხმარებელი საიტის სულ თავშია, ჰედერი ყოველთვის გამოჩნდეს
    if (currentScroll <= 10) {
        headerElement.classList.remove('scroll-down');
        return;
    }

    // თუ ქვემოთ სქროლავს და 100 პიქსელზე მეტი გაიარა – ვმალავთ ჰედერს
    if (currentScroll > lastScrollTop && currentScroll > 100) {
        headerElement.classList.add('scroll-down');
    } else {
        // თუ ზემოთ ამოასქროლებს – მომენტალურად ვაბრუნებთ
        headerElement.classList.remove('scroll-down');
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // მობილურის ბაუნს-ეფექტისგან დაცვა
});

// ==========================================================================
// 🔗 მენიუს გაზიარების სისტემა (Native Web Share API)
// ==========================================================================
const shareMenuBtn = document.getElementById('share-menu-btn');

if (shareMenuBtn) {
    shareMenuBtn.addEventListener('click', async () => {
        const shareData = {
            title: 'FRAGOLA - ციფრული მენიუ',
            text: 'აღმოაჩინე ნამდვილი იტალიური გემო ფრაგოლაში! შეარჩიე კერძები და დაატრიალე ბედის ბორბალი.',
            url: window.location.href // ავტომატურად იღებს საიტის ამჟამინდელ ლინკს
        };

        try {
            // თუ ბრაუზერს აქვს მობილური გაზიარების მხარდაჭერა
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                // ალტერნატივა კომპიუტერებისთვის: ლინკის კოპირება
                await navigator.clipboard.writeText(window.location.href);
                alert("🔗 მენიუს ბმული წარმატებით დაკოპირდა! შეგიძლიათ გაუგზავნოთ მეგობრებს.");
            }
        } catch (err) {
            console.log("გაზიარება გაუქმდა ან მოხდა შეცდომა:", err);
        }
    });
}