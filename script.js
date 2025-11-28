document.addEventListener('DOMContentLoaded', () => {
    // State
    const state = {
        title: '',
        company: '',
        date: '',
        entries: [
            { id: Date.now(), name: '写真セット 1', before: null, during: null, after: null }
        ]
    };

    // DOM Elements
    const elements = {
        titleInput: document.getElementById('construction-name'),
        companyInput: document.getElementById('company-name'),
        dateInput: document.getElementById('construction-date'),
        photoList: document.getElementById('photo-list'),
        addBtn: document.getElementById('add-entry-btn'),
        printBtn: document.getElementById('print-btn'),
        previewBtn: document.getElementById('preview-btn'),
        themeToggle: document.getElementById('theme-toggle'),
        previewTitle: document.getElementById('preview-title'),
        previewCompany: document.getElementById('preview-company'),
        previewDate: document.getElementById('preview-date'),
        pdfPages: document.getElementById('pdf-pages'),
        // Modal
        modal: document.getElementById('preview-modal'),
        closePreviewBtn: document.getElementById('close-preview-btn'),
        modalCloseBtn: document.getElementById('modal-close-btn'),
        modalSaveBtn: document.getElementById('modal-save-btn'),
        modalPreviewContainer: document.getElementById('modal-preview-container')
    };

    // Initialize
    flatpickr("#construction-date", {
        locale: "ja",
        dateFormat: "Y-m-d",
        allowInput: true,
        onChange: function (selectedDates, dateStr, instance) {
            state.date = dateStr;
            updatePreview();
        }
    });

    renderEntries();
    setupEventListeners();
    initTheme();

    // Functions
    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }

    function updateThemeIcon(theme) {
        const icon = elements.themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }

    function setupEventListeners() {
        // Theme Toggle
        elements.themeToggle.addEventListener('click', toggleTheme);

        // Input listeners
        elements.titleInput.addEventListener('input', (e) => {
            state.title = e.target.value;
            updatePreview();
        });
        elements.companyInput.addEventListener('input', (e) => {
            state.company = e.target.value;
            updatePreview();
        });

        // Date input handled by Flatpickr

        // Add Entry
        elements.addBtn.addEventListener('click', () => {
            const newId = Date.now();
            state.entries.push({
                id: newId,
                name: `写真セット ${state.entries.length + 1}`,
                before: null,
                during: null,
                after: null
            });
            renderEntries();
        });

        // Print
        elements.printBtn.addEventListener('click', () => {
            buildPDFContent();
            window.print();
        });

        // Preview Modal
        elements.previewBtn.addEventListener('click', showPreview);
        elements.closePreviewBtn.addEventListener('click', hidePreview);
        elements.modalCloseBtn.addEventListener('click', hidePreview);
        elements.modalSaveBtn.addEventListener('click', () => {
            hidePreview();
            buildPDFContent();
            window.print();
        });

        // Close modal on outside click
        window.addEventListener('click', (e) => {
            if (e.target === elements.modal) {
                hidePreview();
            }
        });
    }

    function updatePreview() {
        elements.previewTitle.textContent = state.title || '工事名未入力';
        elements.previewCompany.textContent = state.company || '会社名未入力';
        elements.previewDate.textContent = state.date ? formatDate(state.date) : '日付未入力';
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    }

    function renderEntries() {
        // Save current scroll position or focus if needed, but for now simple re-render
        elements.photoList.innerHTML = '';

        state.entries.forEach((entry, index) => {
            const entryEl = document.createElement('div');
            entryEl.className = 'card photo-entry';
            entryEl.innerHTML = `
                <div class="entry-header">
                    <div class="entry-title-group">
                        <i class="fa-solid fa-images"></i>
                        <input type="text" class="entry-name-input" value="${entry.name}" data-id="${entry.id}" placeholder="セット名を入力">
                    </div>
                    ${state.entries.length > 1 ? `
                        <button class="btn btn-danger delete-btn" data-id="${entry.id}">
                            <i class="fa-solid fa-trash"></i> 削除
                        </button>
                    ` : ''}
                </div>
                <div class="photo-grid">
                    ${createUploadBox(entry.id, 'before', '施工前', entry.before)}
                    ${createUploadBox(entry.id, 'during', '施工中', entry.during)}
                    ${createUploadBox(entry.id, 'after', '施工後', entry.after)}
                </div>
            `;
            elements.photoList.appendChild(entryEl);
        });

        // Re-attach listeners for dynamic elements
        attachEntryListeners();
    }

    function createUploadBox(id, type, label, currentImage) {
        return `
            <div class="photo-upload-box">
                <div class="photo-label">${label}</div>
                <label class="upload-area ${currentImage ? 'has-image' : ''}" for="file-${id}-${type}">
                    <div class="upload-placeholder">
                        <i class="fa-solid fa-cloud-arrow-up"></i>
                        <span>写真を選択</span>
                    </div>
                    <img src="${currentImage || ''}" class="upload-preview" id="preview-${id}-${type}">
                    <input type="file" id="file-${id}-${type}" accept="image/*" data-id="${id}" data-type="${type}">
                </label>
            </div>
        `;
    }

    function attachEntryListeners() {
        // File Inputs
        document.querySelectorAll('input[type="file"]').forEach(input => {
            input.addEventListener('change', handleFileSelect);
        });

        // Delete Buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                state.entries = state.entries.filter(entry => entry.id !== id);
                renderEntries();
            });
        });

        // Name Inputs
        document.querySelectorAll('.entry-name-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const id = parseInt(e.target.dataset.id);
                const entry = state.entries.find(e => e.id === id);
                if (entry) {
                    entry.name = e.target.value;
                }
            });
        });
    }

    function handleFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;

        const id = parseInt(e.target.dataset.id);
        const type = e.target.dataset.type;

        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target.result;

            // Update State
            const entry = state.entries.find(e => e.id === id);
            if (entry) {
                entry[type] = result;
            }

            // Update UI
            const preview = document.getElementById(`preview-${id}-${type}`);
            const uploadArea = preview.parentElement;

            preview.src = result;
            uploadArea.classList.add('has-image');
        };
        reader.readAsDataURL(file);
    }

    function buildPDFContent() {
        updatePreview(); // Ensure cover is up to date

        // Clear previous pages
        elements.pdfPages.innerHTML = '';

        // Generate pages for each entry
        state.entries.forEach((entry, index) => {
            const page = document.createElement('div');
            page.className = 'page pdf-photo-page';
            page.innerHTML = `
                <div class="pdf-header">
                    <span>${state.title || '工事名未入力'}</span>
                    <span>No. ${index + 1}</span>
                </div>
                <div class="pdf-set-name">${entry.name}</div>
                <div class="pdf-content-wrapper">
                    <div class="pdf-photos-column">
                        <div class="pdf-photo-box">
                            ${entry.before ? `<img src="${entry.before}" class="pdf-photo-img-compact">` : '<div class="pdf-photo-placeholder-compact">写真なし</div>'}
                        </div>
                        <div class="pdf-photo-box">
                            ${entry.during ? `<img src="${entry.during}" class="pdf-photo-img-compact">` : '<div class="pdf-photo-placeholder-compact">写真なし</div>'}
                        </div>
                        <div class="pdf-photo-box">
                            ${entry.after ? `<img src="${entry.after}" class="pdf-photo-img-compact">` : '<div class="pdf-photo-placeholder-compact">写真なし</div>'}
                        </div>
                    </div>
                    <div class="pdf-labels-column">
                        <div class="pdf-label-box">施工前</div>
                        <div class="pdf-label-box">施工中</div>
                        <div class="pdf-label-box">施工後</div>
                    </div>
                </div>
                <div class="pdf-footer">
                    - ${index + 1} -
                </div>
            `;
            elements.pdfPages.appendChild(page);
        });
    }

    function showPreview() {
        buildPDFContent();

        // Clone the preview element to show in modal
        const previewContent = document.getElementById('pdf-preview').cloneNode(true);
        previewContent.style.display = 'block';
        previewContent.style.position = 'static';
        previewContent.style.zIndex = 'auto';
        previewContent.style.transform = 'scale(0.7)';
        previewContent.style.transformOrigin = 'top center';
        previewContent.style.margin = '0 auto';

        elements.modalPreviewContainer.innerHTML = '';
        elements.modalPreviewContainer.appendChild(previewContent);

        elements.modal.classList.add('show');
    }

    function hidePreview() {
        elements.modal.classList.remove('show');
    }
});
