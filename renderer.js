const openBtn = document.getElementById('open-btn');
const contentDiv = document.getElementById('content');

console.log('Renderer loaded');

openBtn.addEventListener('click', async () => {
    console.log('Open button clicked');
    try {
        const result = await window.electronAPI.openFile();
        console.log('File opened result:', result);

        if (result) {
            const { filePath, html } = result;
            contentDiv.innerHTML = html;
        }
    } catch (error) {
        console.error('Error opening file:', error);
        alert('Error opening file: ' + error.message);
    }
});
