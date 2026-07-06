// دالة لتحديث نص الزر بالـ IP المستلم (DOM Manipulation)
function updateButtonText(ip) {
    const button = document.getElementById("ipBtn");
    if (button) {
        button.textContent = ip;
    }
}

// دالة لعرض رسالة الخطأ للمستخدم عبر alert
function handleFetchError(error) {
    console.error("Request Failed:", error.message);
    alert("Error fetching IP: " + error.message);
}

// الدالة الأساسية لطلب الـ IP من الـ API (Requests & Error Handling)
function fetchIpAddress() {
    // ملاحظة: للاختبار وصنع خطأ متعمد، غير الرابط إلى api.ipify.orgx
    const url = "https://api.ipify.org/"; 

    fetch(url)
        .then(function(response) {
            // التحقق من صحة استجابة السيرفر قبل المعالجة
            if (!response.ok) {
                throw new Error("Network response was not ok. Status: " + response.status);
            }
            return response.text();
        })
        .then(updateButtonText) // تمرير الدالة مباشرة للتعامل مع الـ IP
        .catch(handleFetchError); // تمرير دالة الخطأ مباشرة
}

// دالة ربط الحدث بالزر
function initIpTask() {
    const button = document.getElementById("ipBtn");
    if (button) {
        button.addEventListener("click", fetchIpAddress);
    }
}

window.onload = initIpTask;