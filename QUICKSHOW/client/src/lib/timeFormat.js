const timeFormat =(minutes)=>{
    const hours =Math.floor(minutes /60);
    const minutesRemainder = minutes %10;
    return `${hours}h ${minutesRemainder}m`
}
export default timeFormat;