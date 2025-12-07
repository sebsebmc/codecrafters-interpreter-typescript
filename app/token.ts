import { printNumber } from "./util";

export class Token {
    name: TokenType;
    val: string;
    literal: any;

    constructor(name: TokenType, val: string, literal?: any) {
        this.name = name
        this.val = val
        this.literal = literal;
    }

    print() {
        if(this.name != TokenType.NULL) {
            if(this.name == TokenType.NUMBER){
                console.log(tokenName[this.name], this.val, printNumber(this.literal))
            }else {
                console.log(tokenName[this.name], this.val, this.literal ?  this.literal : "null");
            }
        }
    }

    printValue():string {
        if(this.name == TokenType.NULL) {
            return "";
        }
        if(this.name == TokenType.NUMBER){
            return printNumber(this.literal)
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