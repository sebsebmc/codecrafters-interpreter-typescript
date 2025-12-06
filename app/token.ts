export class Token {
    name: TokenType;
    val: string;
    literal: string | null;

    constructor(name: TokenType, val: string, literal?: string) {
        this.name = name
        this.val = val
        this.literal = literal ? literal : null;
    }

    print() {
        if(this.name != TokenType.NULL) {
            console.log(tokenName[this.name], this.val, this.literal ?  this.literal : "null");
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
    STRING,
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
    "STRING",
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
"",
] as const;