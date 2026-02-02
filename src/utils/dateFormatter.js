const monthMap = {
  "01": "Jan",
  "02": "Feb",
  "03": "Mar",
  "04": "Apr",
  "05": "May",
  "06": "Jun",
  "07": "Jul",
  "08": "Aug",
  "09": "Sep",
  10: "Oct",
  11: "Nov",
  12: "Dec",
};

export function formatDate(yearMonth) {
  const pattern = /^\d{4}-(0[1-9]|1[0-2])$/;

  if (!pattern.test(yearMonth)) return "Present";

  const [year, month] = yearMonth.split("-");
  const monthAbb = monthMap[month];

  return monthAbb + ", " + year;
}
