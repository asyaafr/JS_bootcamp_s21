const dayStart = "07:30"
const dayEnd = "17:45"

function toMinutes (time) {

    const [h, m] = time.split (":");
    return Number(h) * 60 + Number(m);
}


function scheduleMeeting(startTime, durationMinutes) {

    const start = toMinutes (startTime);
    const end = toMinutes (dayEnd);
    const dayStartMin = toMinutes (dayStart);

    const meetingEnd = start + durationMinutes;

    if (start < dayStartMin || meetingEnd > end) {
        return false;
    }

    return true;

}

console.log (scheduleMeeting("7:30", 15))
console.log (scheduleMeeting("7:15", 30))
console.log (scheduleMeeting("7:30", 30))
console.log (scheduleMeeting("11:30", 60))
console.log (scheduleMeeting("17:00", 45))
console.log (scheduleMeeting("17:30", 30))
console.log (scheduleMeeting("18:00", 15))