
export function printNumber(val: number):string {
    return val.toLocaleString("en-EN", {useGrouping:false, minimumFractionDigits: 1, maximumFractionDigits:10});
}