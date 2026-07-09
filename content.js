// Listener'ın sayfaya birden fazla kez eklenmesini önleyen kontrol
if (!window.hasTokenOptimizerListener) {
    window.hasTokenOptimizerListener = true;

    // Bildirim (Toast) elementi için global değişken
    let loadingToast = null;

    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        
        // YÜKLENİYOR BİLDİRİMİNİ GÖSTER
        if (request.action === "showLoading") {
            if (loadingToast) return; // Zaten ekrandaysa tekrar oluşturma

            loadingToast = document.createElement("div");
            loadingToast.innerText = "⏳ Optimizing tokens...";
            
            // Bildirimin CSS tasarımları
            Object.assign(loadingToast.style, {
                position: "fixed",
                bottom: "20px",
                right: "20px",
                backgroundColor: "#2c3e50",
                color: "#ecf0f1",
                padding: "12px 20px",
                borderRadius: "8px",
                zIndex: "999999",
                fontFamily: "Arial, sans-serif",
                fontSize: "14px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                transition: "opacity 0.3s ease-in-out"
            });
            
            document.body.appendChild(loadingToast);
        }

        // YÜKLENİYOR BİLDİRİMİNİ GİZLE
        if (request.action === "hideLoading") {
            if (loadingToast) {
                loadingToast.remove();
                loadingToast = null;
            }
        }

        // METNİ DEĞİŞTİR
        if (request.action === "replaceText") {
            const newText = request.newText;
            document.execCommand("insertText", false, newText);
        }
    });
}