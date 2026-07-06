// دالة مساعدة لإضافة صفر إذا كان الرقم أقل من 10 (التحقق وتنسيق البيانات)
function formatTimeComponent(component) {
    if (component < 10) {
        return "0" + component;
    }
    return component;
}

// الدالة المسؤولة عن جلب الوقت وتحديث الـ DOM
function updateClock() {
    try {
        const now = new Date();
        
        let hours = formatTimeComponent(now.getHours());
        let minutes = formatTimeComponent(now.getMinutes());
        let seconds = formatTimeComponent(now.getSeconds());
        
        const timeString = hours + ":" + minutes + ":" + seconds;
        
        const clockElement = document.getElementById("clock");
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    } catch (error) {
        console.error("Failed to update clock:", error.message);
    }
}

// دالة تشغيل الساعة بانتظام كل ثانية
function startClock() {
    // مررنا اسم الدالة updateClock مباشرة بدون Arrow Function
    setInterval(updateClock, 1000);
    // تشغيل فوري أول ما تفتح الصفحة عشان ما نستنى ثانية كاملة
    updateClock(); 
}

window.onload = startClock;