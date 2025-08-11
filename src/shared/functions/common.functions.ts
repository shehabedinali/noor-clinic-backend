
export function generatePassword(number: boolean, symbol: boolean, length: number) {

    function getRandomLower() {
        return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
    }

    function getRandomNumber() {
        return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
    }

    function getRandomSymbol() {
        const symbols = '!@#$%^&*(){}[]=<>/,.'
        return symbols[Math.floor(Math.random() * symbols.length)];
    }
    let generatedPassword = '';
    let variationsCount = [number, symbol].length

    for (let i = 0; i < length; i += variationsCount) {
        if (number) {
            generatedPassword += getRandomNumber()
        }
        if (symbol) {
            generatedPassword += getRandomSymbol()
        }
        generatedPassword += getRandomLower()
    }

    const finalPassword = generatedPassword.slice(0, length);

    return finalPassword;
}


export function getTimeDifference(startDate: Date, endDate: Date) {
    const diffTime = Math.abs(startDate.getTime() - endDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60));
    return diffDays
}

function getDaysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
}


export function* monthsInRange(startDate: Date, endDate: Date) {
    let currentDate = new Date(startDate);
    endDate = new Date(endDate);

    while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const monthName = currentDate.toLocaleString('default', { month: 'long' });
        const daysInMonth = getDaysInMonth(year, month);

        yield {
            monthCode: formatDateToYYMM(currentDate),
            monthName: monthName,
            firstDayOfMonth: new Date(year, month, 1),
            lastDayOfMonth: new Date(year, month, daysInMonth),
        };

        // Move to the first day of the next month
        currentDate.setMonth(currentDate.getMonth() + 1);
        currentDate.setDate(1);
    }
}

export function getDaysInDateRange(startDate: Date, endDate: Date) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    let days:Date[] = [];

    if (start > end) {
        console.error("Start date cannot be after the end date");
        return days; // Return an empty array if start is after end
    }

    let currentDate = new Date(start); // Create a copy to avoid modifying the original start date

    while (currentDate <= end) {
        days.push(new Date(currentDate)); // Push a *new* Date object to avoid issues with references
        currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
    }

    return days;
}

export function formatDateToYYMMDD(date: Date) {
    const year = String(date.getFullYear()).slice(-2); // Get last two digits of the year
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
}

export function formatDateToYYMM(date: Date) {
    const year = String(date.getFullYear()).slice(-2); // Get last two digits of the year
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    return `${year}${month}`;
}

export function pickRandomItems<T>(array: T[], n: number): T[] {
    if (n <= 0) {
        return [];
    }
    if (n >= array.length) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    const shuffled = [...array]; 
    const result: T[] = [];
    let currentIndex = array.length;
    let randomIndex: number;

    while (result.length < n && currentIndex > 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--; 
        [shuffled[currentIndex], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[currentIndex]];
        result.push(shuffled[currentIndex]);
    }

    return result;
}


export function isDayDifferenceGreater(date1: Date, date2: Date, threshold: number = 10): boolean {
    if (!(date1 instanceof Date) || !(date2 instanceof Date)) {
      return false;
    }
    const differenceMs = Math.abs(date1.getTime() - date2.getTime());
    const millisecondsInADay = 1000 * 60 * 60 * 24;
    const differenceDays = differenceMs / millisecondsInADay;
    return differenceDays > threshold;
  }

export function getWeekRangeKey(date:Date) {
  const day = date.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6
  const offsetToMonday = (day + 6) % 7;

  const monday = new Date(date);
  monday.setDate(date.getDate() - offsetToMonday);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return `${formatDateToYYMMDD(monday)}-${formatDateToYYMMDD(sunday)}`;
}

export function getDateNDaysAgo(selectedDate: Date, n: number): Date {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - n);
    return d;
}

export function parseYYMMDD(code:string) {
  const year = 2000 + parseInt(code.slice(0, 2)); 
  const month = parseInt(code.slice(2, 4)) - 1;
  const day = parseInt(code.slice(4, 6));
  return new Date(year, month, day);
}