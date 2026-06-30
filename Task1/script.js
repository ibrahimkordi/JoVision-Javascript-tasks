// دالة الطباعة المنفصلة
function printHello() {
    try {
        console.log("Hello World");
    } catch (error) {
        console.error("An error occurred: ", error.message);
    }
}

// دالة منفصلة لربط الحدث (Event Handler) بدلاً من الـ Arrow Function
function setupEventListeners() {
    const button = document.getElementById("clickBtn");
    
    if (button) {
        // مررنا اسم الدالة printHello كـ argument بدون استخدام Arrow Function () =>
        button.addEventListener("click", printHello);
    } else {
        console.error("Button with ID 'clickBtn' was not found.");
    }
}

// تشغيل دالة الربط عند تحميل الصفحة
window.onload = setupEventListeners;