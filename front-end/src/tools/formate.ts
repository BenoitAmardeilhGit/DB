/**
 * 
 * @param date 
 * @returns 
 */
export function formatedDate(date: string) {
  if (date) {
    const formated = new Date(date);

    const year = formated.getFullYear();
    const mouth = (formated.getMonth() < 10) ? "0" + formated.getMonth() : formated.getMonth();
    const day = formated.getDate();

    return (`${day}-${mouth}-${year}`);
  }
}

/**
 * 
 * @param phone 
 */
export function formatedPhone(phone: string) {
  if (phone) {
    return phone.replace(/(\d{2})(?=\d)/g, "$1.").trim();
  }
}