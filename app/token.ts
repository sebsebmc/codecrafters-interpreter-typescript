export default class Token {
    name: string;
    val: string;

    constructor(name: string, val: string) {
        this.name = name
        this.val = val
    }

    print() {
        console.log(this.name, this.val, "null");
    }
}