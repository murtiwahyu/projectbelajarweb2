(() => {
  const STORAGE_KEY = "cv_manajemen_content_v1";

  const cvSheet = document.getElementById("cvContent");
  const toggleEditBtn = document.getElementById("toggleEditBtn");
  const resetBtn = document.getElementById("resetBtn");
  const printBtn = document.getElementById("printBtn");
  const editStatus = document.getElementById("editStatus");

  const defaultHTML = cvSheet.innerHTML;
  let isEditing = false;

  // Muat perubahan tersimpan jika ada
  const savedHTML = localStorage.getItem(STORAGE_KEY);
  if (savedHTML) {
    cvSheet.innerHTML = savedHTML;
  }

  function getEditableNodes() {
    return cvSheet.querySelectorAll("[data-editable]");
  }

  function saveContent() {
    localStorage.setItem(STORAGE_KEY, cvSheet.innerHTML);
  }

  function setEditMode(enabled) {
    isEditing = enabled;
    document.body.classList.toggle("is-editing", enabled);
    toggleEditBtn.setAttribute("aria-pressed", String(enabled));
    toggleEditBtn.querySelector("span").textContent = enabled ? "Selesai Edit" : "Edit Konten";
    editStatus.textContent = enabled
      ? "Mode edit aktif: klik teks mana saja untuk mengubah, otomatis tersimpan."
      : 'Klik "Edit Konten" untuk menyesuaikan data Anda.';

    getEditableNodes().forEach((el) => {
      el.contentEditable = enabled ? "true" : "false";
    });
  }

  toggleEditBtn.addEventListener("click", () => {
    setEditMode(!isEditing);
  });

  cvSheet.addEventListener("input", () => {
    if (isEditing) {
      saveContent();
    }
  });

  resetBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    cvSheet.innerHTML = defaultHTML;
    if (isEditing) {
      setEditMode(true);
    }
    editStatus.textContent = "Konten dikembalikan ke template awal.";
  });

  printBtn.addEventListener("click", () => {
    if (isEditing) {
      setEditMode(false);
    }
    window.print();
  });
})();
