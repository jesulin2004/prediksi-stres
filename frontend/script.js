document.getElementById("stressForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = {};

  formData.forEach((value, key) => {
    data[key] = Number(value);
  });

  const hasil = document.getElementById("hasil");
  const hasilBox = document.getElementById("hasilBox");
  const saran = document.getElementById("saran");
  const submitBtn = document.getElementById("submitBtn");

  hasil.textContent = "Memproses...";
  saran.textContent = "Sistem sedang menganalisis jawaban Anda.";
  hasilBox.className = "hasil-box default";
  submitBtn.disabled = true;
  submitBtn.textContent = "Sedang memproses...";

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    const level = result.stress_level;

    hasil.textContent = level;

    if (level === "Low") {
      hasilBox.className = "hasil-box low";
      saran.textContent =
        "Tingkat stres Anda tergolong rendah. Pertahankan pola hidup sehat, waktu istirahat yang cukup, dan kebiasaan belajar yang teratur agar kondisi tetap stabil.";
    } else if (level === "Moderate") {
      hasilBox.className = "hasil-box moderate";
      saran.textContent =
        "Tingkat stres Anda tergolong sedang. Cobalah mengatur waktu belajar dengan lebih baik, menjaga kualitas tidur, dan mencari dukungan dari keluarga, teman, atau dosen saat beban terasa meningkat.";
    } else if (level === "High") {
      hasilBox.className = "hasil-box high";
      saran.textContent =
        "Tingkat stres Anda tergolong tinggi. Disarankan untuk segera melakukan manajemen stres, mengurangi beban yang tidak perlu, berbicara dengan orang terpercaya, dan mempertimbangkan konsultasi dengan pihak kampus atau tenaga profesional.";
    } else {
      hasilBox.className = "hasil-box default";
      saran.textContent =
        "Hasil prediksi berhasil diproses, tetapi kategori belum dikenali oleh sistem.";
    }
  } catch (error) {
    hasil.textContent = "Terjadi error";
    saran.textContent = "Gagal terhubung ke server prediksi. Pastikan backend Flask sedang berjalan.";
    hasilBox.className = "hasil-box default";
    console.error(error);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Prediksi Tingkat Stress";
  }
});