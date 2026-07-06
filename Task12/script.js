// دالة التحقق من البيانات (Validation) ومعالجة البيانات
function processUserData() {
    try {
        const nameField = document.getElementById("nameInput");
        const ageField = document.getElementById("ageInput");

        if (!nameField || !ageField) {
            throw new Error("Form elements are missing.");
        }

        const inputName = nameField.value.trim();
        const inputAge = ageField.value.trim();

        // التحقق من صحة المدخلات قبل المعالجة (Check input validity)
        if (inputName === "" || inputAge === "") {
            alert("Please fill in all fields.");
            return;
        }

        if (isNaN(inputAge) || parseInt(inputAge) <= 0) {
            alert("Please enter a valid age.");
            return;
        }

        // إنشاء الـ Object المطلوب
        const userObject = {
            name: inputName,
            age: inputAge,
            timestamp: new Date().toLocaleString()
        };

        // تفكيك الـ Object (Object Destructuring) حسب الشروط
        const { name, age, timestamp } = userObject;

        // عرض البوب أب المطلوبة بالبيانات المفككة
        alert("Your name is: " + name + "\nYour age is: " + age + "\nTimestamp: " + timestamp);

    } catch (error) {
        console.error("Error processing form:", error.message);
    }
}

// دالة ربط الحدث
function initTask12() {
    const button = document.getElementById("submitBtn");
    if (button) {
        button.addEventListener("click", processUserData);
    }
}

window.onload = initTask12;