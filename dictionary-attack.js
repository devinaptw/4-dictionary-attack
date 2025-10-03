const fs = require("fs");
const crypto = require("crypto");

const TARGET = "0110b96270248f746ecca06f1ce09746";
const FILENAME = "pinlist.txt";

function md5hex(s) {
	return crypto.createHash("md5").update(String(s), "utf8").digest("hex");
}

try {
	const text = fs.readFileSync(FILENAME, "utf8");
	const lines = text.split(/\r?\n/);
	for (let i = 0; i < lines.length; i++) {
		const raw = lines[i].trim();
		if (!raw || raw.startsWith("#")) continue;

		let pin = raw;
		if (/^\d+$/.test(pin) && pin.length <= 6) {
			pin = pin.padStart(6, "0");
		}

		if (!/^\d{6}$/.test(pin)) continue;

		const h = md5hex(pin);
		if (h === TARGET) {
			console.log("Pin ditemukan: ");
			console.log("baris-ke :", i + 1);
			console.log("pin      :", pin);
			process.exit(0);
		}
	}

	console.log("Tidak ditemukan pin yang cocok pada ", FILENAME);
	process.exit(1);
} catch (err) {
	console.error("Error:", err.message);
	process.exit(2);
}
