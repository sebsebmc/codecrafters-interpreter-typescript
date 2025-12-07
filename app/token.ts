import { printNumber } from "./util";

export class Token {
    kind: TokenType;
    val: string;
    literal: any;

    constructor(kind: TokenType, val: string, literal?: any) {
        this.kind = kind
        this.val = val
        this.literal = literal;
    }

    print() {
        if(this.kind != TokenType.NULL) {
            if(this.kind == TokenType.NUMBER){
                console.log(tokenName[this.kind], this.val, printNumber(this.literal))
            }else {
                console.log(tokenName[this.kind], this.val, this.literal ?  this.literal : "null");
            }
        }
    }

    printValue():string {
        if(this.kind == TokenType.NULL) {
            return "";
        }
        if(this.kind == TokenType.NUMBER){
            return printNumber(this.literal)
        }else if( this.kind == TokenType.STRING){
            return this.literal;
        }else {
            return this.val;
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
    NUMBER,
    IDENTIFIER,
    AND,
    CLASS,
    ELSE,
    FALSE,
    FOR,
    FUN,
    IF,
    NIL,
    OR,
    PRINT,
    RETURN,
    SUPER,
    THIS,
    TRUE,
    VAR,
    WHILE,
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
    "NUMBER",
    "IDENTIFIER",
    "AND", 
    "CLASS", 
    "ELSE", 
    "FALSE", 
    "FOR", 
    "FUN", 
    "IF", 
    "NIL", 
    "OR", 
    "PRINT", 
    "RETURN", 
    "SUPER", 
    "THIS", 
    "TRUE", 
    "VAR", 
    "WHILE"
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
"",
"",
] as const;