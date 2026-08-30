/**
 * Utility fungsi matematika reusable untuk Berburu KPK & FPB
 */

/**
 * Menghitung FPB (Faktor Persekutuan Terbesar) dari dua bilangan dengan Algoritma Euclidean
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
export function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x;
}

/**
 * Menghitung KPK (Kelipatan Persekutuan Terkecil) dari dua bilangan
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
export function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Mendapatkan seluruh faktor positif dari suatu bilangan (terurut naik)
 * @param {number} number 
 * @returns {number[]}
 */
export function getFactors(number) {
  const num = Math.abs(number);
  if (num === 0) return [];
  const factors = [];
  for (let i = 1; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      factors.push(i);
      if (i !== num / i) {
        factors.push(num / i);
      }
    }
  }
  return factors.sort((a, b) => a - b);
}

/**
 * Mendapatkan daftar kelipatan dari suatu bilangan hingga batas maksimum
 * @param {number} number 
 * @param {number} max 
 * @returns {number[]}
 */
export function getMultiples(number, max = 100) {
  const num = Math.abs(number);
  if (num === 0) return [];
  const multiples = [];
  for (let i = num; i <= max; i += num) {
    multiples.push(i);
  }
  return multiples;
}

/**
 * Mengecek apakah 'number' merupakan faktor dari 'target'
 * Contoh: isFactor(3, 12) => true (12 % 3 === 0)
 * @param {number} number 
 * @param {number} target 
 * @returns {boolean}
 */
export function isFactor(number, target) {
  if (!number || !target) return false;
  return target % number === 0;
}

/**
 * Mengecek apakah 'number' merupakan kelipatan dari 'target'
 * Contoh: isMultiple(12, 4) => true (12 % 4 === 0)
 * @param {number} number 
 * @param {number} target 
 * @returns {boolean}
 */
export function isMultiple(number, target) {
  if (!number || !target) return false;
  return number % target === 0;
}

/**
 * Validasi input angka A dan B
 * @param {any} a 
 * @param {any} b 
 * @returns {{ valid: boolean, message: string }}
 */
export function validateNumbers(a, b) {
  const numA = Number(a);
  const numB = Number(b);

  if (a === "" || b === "" || a === null || b === null) {
    return { valid: false, message: "⚠️ Harap isi kedua Angka A dan Angka B!" };
  }
  if (isNaN(numA) || isNaN(numB)) {
    return { valid: false, message: "⚠️ Angka A dan B harus berupa nomor valid." };
  }
  if (!Number.isInteger(numA) || !Number.isInteger(numB)) {
    return { valid: false, message: "⚠️ Angka A dan B harus berupa bilangan bulat positif." };
  }
  if (numA <= 0 || numB <= 0) {
    return { valid: false, message: "⚠️ Angka A dan B harus lebih besar dari 0." };
  }
  if (numA === numB) {
    return { valid: false, message: "⚠️ Angka A dan B tidak boleh sama! Masukkan angka yang berbeda." };
  }

  return { valid: true, message: "" };
}
