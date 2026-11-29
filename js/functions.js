const hasValidLength = (str, maxLength) => str.length <= maxLength;

const isPalindrome = (str) => {
  const normalizeStr = str.toLowerCase().replaceAll(' ', '');
  const reversedStr = normalizeStr.split('').reverse().join('');
  return normalizeStr === reversedStr;
};

const getNumbersFromString = (str) => {
  if (Number.isFinite(str)) {
    const normalizeNumber = str.toString().replace('.', ''); // число без дробной части "12.34 -> 1234"
    return Math.abs(parseInt(normalizeNumber, 10));
  }
  const result = str.split('').filter((char) => !Number.isNaN(parseInt(char, 10))).join('');
  return result.length > 0 ? Math.abs(parseInt(result, 10)) : NaN;
};

const isValidMeetingTime = (startWork, endWork, startMeet, durationMinutes) => {
  const calculateMinutesByTime = (time) => {
    const [ hours, minutes ] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const startWorkingDate = calculateMinutesByTime(startWork);
  const endWorkingDate = calculateMinutesByTime(endWork);
  const startMeetingDate = calculateMinutesByTime(startMeet);
  const endMeetingDate = startMeetingDate + durationMinutes;

  return startMeetingDate >= startWorkingDate && endMeetingDate <= endWorkingDate;
};
