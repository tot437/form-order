function downloadCsv() {
  const headers = ["ID", "Full name", "Phone", "Address", "Order", "Shipping", "Action", "Date & Time"];
  const rows = orders.map(item => [
    item.id,
    item.fullName,
    item.phone,
    item.address,
    item.order,
    item.shipping,
    item.action,
    item.dateTime
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  // \uFEFF لفتح الحروف العربية بشكل سليم في Excel
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "orders.csv";
  a.click();
  URL.revokeObjectURL(url);
}

if (loginForm) {
  addDownloadButton();

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
      id: Date.now(),
      fullName: username ? username.value.trim() : "",
      phone: phoneNumber ? phoneNumber.value.trim() : "",
      address: Address ? Address.value.trim() : "",
      order: products ? products.value.trim() : "",
      shipping: shopingPrice ? shopingPrice.value : "",
      action: "حفظ",
      dateTime: getNow()
    };

    orders.push(record);
    saveOrders();
    loginForm.reset();
    alert("تم حفظ الطلب بنجاح! اضغطي زر (تحميل ملف Excel) لتنزيل الملف.");
  });
}

