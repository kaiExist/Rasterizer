const TABLE_SIZE = 360; // For angles in degrees, 0 to 359
const DEG_TO_RAD = Math.PI / 180;

let sinLUT = [];
let cosLUT = [];

function initTrigLookupTables() {
    for (let i = 0; i < TABLE_SIZE; i++) {
        const angleInRadians = i * DEG_TO_RAD;
        sinLUT[i] = Math.sin(angleInRadians);
        cosLUT[i] = Math.cos(angleInRadians);
    }
}

// Initialize the tables
initTrigLookupTables();

function sin(radians) {
    // Ensure the angle is within the 0-359 range
    let index = Math.round(radians / DEG_TO_RAD) % TABLE_SIZE;
    if (index < 0) {
        index += TABLE_SIZE;
    }
    return sinLUT[Math.floor(index)];
}

function cos(radians) {
    // Ensure the angle is within the 0-359 range
    let index = Math.round(radians / DEG_TO_RAD) % TABLE_SIZE;
    if (index < 0) {
        index += TABLE_SIZE;
    }
    return cosLUT[Math.floor(index)];
}