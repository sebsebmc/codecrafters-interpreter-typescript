export class Token {
    name: TokenType;
    val: string;

    constructor(name: TokenType, val: string) {
        this.name = name
        this.val = val
    }

    print() {
        if(this.name != TokenType.NULL) {
            console.log(tokenName[this.name], this.val, "null");
        }
    }
}

export enum TokenType {
    EOF,
    NULL,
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
    EQUAL,
    EQUAL_EQUAL,
    BANG,
    BANG_EQUAL,
    LESS,
    LESS_EQUAL,
    GREATER,
    GREATER_EQUAL,
}

const tokenName = [
    "EOF",
    "NULL",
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
    "RIGHT_BRACE",
    "EQUAL",
    "EQUAL_EQUAL",
    "BANG",
    "BANG_EQUAL",
    "LESS",
    "LESS_EQUAL",
    "GREATER",
    "GREATER_EQUAL",
] as const;

const tokenStr = [
 "",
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
"=",
"==",
"!",
"!=",
"<",
"<=",
">",
">=",

] as const;