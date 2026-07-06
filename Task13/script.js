// دالة عرض النتائج وتفكيك أوبجكت الـ Response المستلم (Object Destructuring)
function displayAgifyResult(data) {
    // تفكيك البيانات المستلمة من الـ API
    const { name, age } = data;

    if (!age) {
        alert("Your name is: " + name + "\nYour age is: Unknown (No data available)");
    } else {
        alert("Your name is: " + name + "\nYour age is: " + age);
    }
}

// دالة معالجة أخطاء الطلب أونلاين
function handleAgifyError(error) {
    console.error("API Request Failed:", error.message);
    alert("Failed to get data from Agify API: " + error.message);
}

// الدالة الأساسية لإرسال الطلب (Request)
function fetchAgePrediction() {
    const nameField = document.getElementById("agifyName");
    if (!nameField) return;

    const inputName = nameField.value.trim();

    // التحقق من صحة المدخلات
    if (inputName === "") {
        alert("Please enter a name first.");
        return;
    }

    const url = "https://api.agify.io?name=" + encodeURIComponent(inputName);

    fetch(url)
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Server error status: " + response.status);
            }
            return response.json();
        })
        .then(displayAgifyResult) // تمرير الدالة مباشرة للتعامل مع النتيجة
        .catch(handleAgifyError); // تمرير دالة الخطأ مباشرة
}

// دالة ربط الحدث
function initTask13() {
    const button = document.getElementById("agifySubmit");
    if (button) {
        button.addEventListener("click", fetchAgePrediction);
    }
}

window.onload = initTask13;