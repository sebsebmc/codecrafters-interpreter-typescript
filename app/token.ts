export class Token {
    name: TokenType;
    val: string;

    constructor(name: TokenType, val: string) {
        this.name = name
        this.val = val
    }

    print() {
        console.log(tokenName[this.name], this.val, "null");
    }
}

export enum TokenType {
    EOF,
	COMMA ,
	DOT ,
	MINUS ,
	PLUS ,
	SEMICOLON ,
	SLASH ,
	STAR ,
	LEFT_PAREN ,
	RIGHT_PAREN ,
	LEFT_BRACE ,
	RIGHT_BRACE ,
}

const tokenName = [
    "EOF",
    "COMMA",
    "DOT",
    "MINUS",
    "PLUS",
    "SEMICOLON",
    "SLASH",
    "STAR",
    "LEFT_PAREN",
    "RIGHT_PAREN",
    "LEFT_BRACE",
    "RIGHT_BRACE"] as const;

const tokenStr = [
 "",
",",
".",
"-",
"+",
";",
"/",
"*",
"(",
")",
"{",
"}",
] as const;