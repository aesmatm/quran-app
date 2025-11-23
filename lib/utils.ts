/**
 * Converts English digits to Arabic-Indic digits
 * @param num - The number to convert
 * @returns string - The number in Arabic-Indic format
 */
export function toArabicNumerals(num: number | string): string {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const numStr = num.toString();
  
  return numStr
    .split('')
    .map((digit) => {
      const digitNum = parseInt(digit);
      if (!isNaN(digitNum) && digitNum >= 0 && digitNum <= 9) {
        return arabicDigits[digitNum];
      }
      return digit;
    })
    .join('');
}

