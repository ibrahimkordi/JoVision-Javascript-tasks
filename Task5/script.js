// 1. دالة مخصصة لإنشاء المصفوفة وحساب المجموع
function calculateSumFrom0To100() {
    try {
        let numbers = [];
        let sum = 0;

        // إنشاء المصفوفة من 0 إلى 100
        for (let i = 0; i <= 100; i++) {
            numbers.push(i);
        }

        // حساب المجموع باستخدام Loop
        for (let i = 0; i < numbers.length; i++) {
            sum += numbers[i];
        }

        console.log("Task 4 - Total Sum:", sum);
    } catch (error) {
        console.error("Error in calculation:", error.message);
    }
}

// 2. دالة منفصلة لربط الحدث (Event Handler)
function initTask4() {
    const button = document.getElementById("sumBtn");
    if (button) {
        button.addEventListener("click", calculateSumFrom0To100);
    } else {
        console.error("Button not found!");
    }
}

window.onload = initTask4;