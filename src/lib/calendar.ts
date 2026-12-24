export const matchEndsAt = Date.parse("2027-01-01T08:00:00Z");
export const matchIsOpen = (now: number) => now < matchEndsAt;

const juba = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Juba", hourCycle: "h23",
  weekday: "short", hour: "2-digit", minute: "2-digit",
});

export function getJubaState(now = new Date()) {
  const { weekday, hour, minute } = Object.fromEntries(
    juba.formatToParts(now).map(({ type, value }) => [type, value])
  );
  const h = Number(hour);
  const minutes = h * 60 + Number(minute);
  const school = !["Sat", "Sun"].includes(weekday) && minutes >= 480 && minutes < 930;
  const phase = school ? "school" : minutes < 360 || minutes >= 1155 ? "night"
    : minutes < 405 ? "dawn" : minutes >= 1110 ? "dusk" : "day";
  return { time: `${h % 12 || 12}:${minute}${h < 12 ? "am" : "pm"}`, phase };
}
