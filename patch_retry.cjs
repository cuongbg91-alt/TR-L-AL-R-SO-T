const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
`        // Đối với lỗi 500 hoặc 503 hoặc 429 quá tải: chuyển ngay sang mô hình dự phòng tiếp theo
        if (statusCode === 500 || statusCode === 503) {
          break;
        }`,
`        // Đối với lỗi 500 hoặc 503 hoặc 429 quá tải: thử lại
        if (statusCode === 500 || statusCode === 503) {
           // Do nothing, let it retry below
        }`
);

fs.writeFileSync('server.ts', code);
