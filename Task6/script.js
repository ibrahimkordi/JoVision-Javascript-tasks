// دالة مساعدة لإنشاء مصفوفة من 0 إلى 100
function createBaseArray() {
    let arr = [];
    for (let i = 0; i <= 100; i++) {
        arr.push(i);
    }
    return arr;
}

// دالة خلط المصفوفة الموفرة في الـ Hints
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// دالة المقارنة لترتيب المصفوفة تنازلياً (Descending Sort)
function compareDescending(a, b) {
    return b - a;
}

// --- العمليات الـ 5 للأزرار ---

// A. الأعداد غير القابلة للقسمة على 3
function handleButtonA() {
    try {
        let arr = createBaseArray();
        let filtered = arr.filter(function(num) {
            return num % 3 !== 0;
        });
        console.log("Button A (Not divisible by 3):", filtered);
    } catch (e) { console.error(e.message); }
}

// B. إضافة أعداد من 100 إلى 150
function handleButtonB() {
    try {
        let arr = createBaseArray();
        for (let i = 100; i <= 150; i++) {
            arr.push(i);
        }
        console.log("Button B (Added 100-150):", arr);
    } catch (e) { console.error(e.message); }
}

// C. إضافة 3 لكل عنصر
function handleButtonC() {
    try {
        let arr = createBaseArray();
        let mapped = arr.map(function(num) {
            return num + 3;
        });
        console.log("Button C (Each element + 3):", mapped);
    } catch (e) { console.error(e.message); }
}

// D. طباعة العناصر من إندكس 20 إلى 40
function handleButtonD() {
    try {
        let arr = createBaseArray();
        let sliced = arr.slice(20, 41); // 41 لأن النهاية غير مشمولة في slice
        console.log("Button D (Index 20 to 40):", sliced);
    } catch (e) { console.error(e.message); }
}

// E. الخلط والترتيب التنازلي
function handleButtonE() {
    try {
        let arr = createBaseArray();
        shuffleArray(arr);
        console.log("Button E (Shuffled):", arr);
        
        arr.sort(compareDescending);
        console.log("Button E (Sorted Descending):", arr);
    } catch (e) { console.error(e.message); }
}

// --- ربط الأحداث بالأزرار ---
function initTask6() {
    try {
        document.getElementById("btnA").addEventListener("click", handleButtonA);
        document.getElementById("btnB").addEventListener("click", handleButtonB);
        document.getElementById("btnC").addEventListener("click", handleButtonC);
        document.getElementById("btnD").addEventListener("click", handleButtonD);
        document.getElementById("btnE").addEventListener("click", handleButtonE);
    } catch (error) {
        console.error("Initialization failed:", error.message);
    }
}

window.onload = initTask6;