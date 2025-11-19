function renkDegistir() {
    // Rastgele bir renk oluşturuyoruz
    const renkler = ["red", "blue", "green", "yellow", "purple", "orange"];
    const rastgeleSayi = Math.floor(Math.random() * renkler.length);
    
    // Sayfanın arka planını değiştiriyoruz
    document.body.style.backgroundColor = renkler[rastgeleSayi];
    
    alert("Renk değiştirildi: " + renkler[rastgeleSayi]);
}