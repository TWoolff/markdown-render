const { Jimp } = require('jimp');

async function createIcon() {
    const size = 1024;
    const image = new Jimp({ width: size, height: size, color: '#1e1e1e' }); // Dark background

    // Draw a blue rounded rectangle (simulated by a smaller rect)
    const margin = 100;
    const rectSize = size - (margin * 2);

    // Simple loop to draw a blue box in the middle
    image.scan(margin, margin, rectSize, rectSize, function (x, y, idx) {
        this.bitmap.data[idx + 0] = 0x00; // R
        this.bitmap.data[idx + 1] = 0x7a; // G
        this.bitmap.data[idx + 2] = 0xcc; // B
        this.bitmap.data[idx + 3] = 0xff; // A
    });

    // Draw a white "M" shape (manually)
    // M consists of two vertical lines and two diagonal lines
    const mColor = 0xffffffff;
    const mMargin = 300;
    const mWidth = 100;
    const mHeight = size - (mMargin * 2);

    // Left leg
    image.scan(mMargin, mMargin, mWidth, mHeight, function (x, y, idx) {
        this.bitmap.data[idx] = 255;
        this.bitmap.data[idx + 1] = 255;
        this.bitmap.data[idx + 2] = 255;
        this.bitmap.data[idx + 3] = 255;
    });

    // Right leg
    image.scan(size - mMargin - mWidth, mMargin, mWidth, mHeight, function (x, y, idx) {
        this.bitmap.data[idx] = 255;
        this.bitmap.data[idx + 1] = 255;
        this.bitmap.data[idx + 2] = 255;
        this.bitmap.data[idx + 3] = 255;
    });

    // Diagonals (simplified as a block for now to avoid complex math in this quick script)
    // Center block
    image.scan(size / 2 - 50, mMargin + 100, 100, 100, function (x, y, idx) {
        this.bitmap.data[idx] = 255;
        this.bitmap.data[idx + 1] = 255;
        this.bitmap.data[idx + 2] = 255;
        this.bitmap.data[idx + 3] = 255;
    });

    await image.write('icon.png');
    console.log('icon.png created');
}

createIcon();
