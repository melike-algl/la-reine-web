// İletişim sayfasındaki form için basit bir teşekkür mesajı fonksiyonu
function mesajGonder() {
    alert("Mesajınız La Reine ekibine ulaştı. En kısa sürede dönüş yapacağız!");
}

// Yönerge Madde 8: Basit bir uygulama (İndirim Hesaplayıcı)
// Bu fonksiyon, kullanıcı "LAREINE20" kodunu girerse fiyatı düşürür.
// İndirim kuponunu kontrol eden ve fiyatı güncelleyen fonksiyon
function kuponUygula() {
    // Kullanıcının kutuya yazdığı metni (kodu) alıyoruz
    var kod = document.getElementById("kuponInput").value;
    
    // Eğer yazdığı kod bizim belirlediğimiz "LAREINE20" ise indirim yapıyoruz
    if (kod === "LAREINE20") {
        alert("Kupon başarıyla uygulandı! %20 indirim yapıldı.");
        
        // Sepet sayfasındaki toplam fiyat yazısını bulup yenisiyle değiştiriyoruz
        // Not: 1650 TL'nin %20 indirimlisi 1320 TL eder.
        document.getElementById("toplamFiyat").innerHTML = "Toplam: 1.320 TL";
    } else {
        // Kod yanlışsa uyarı veriyoruz
        alert("Geçersiz kupon kodu!");
    }
}