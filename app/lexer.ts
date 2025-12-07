import {Token, TokenType} from './token.js'

export default function lex(input:string): {tokens: Token[], errors: boolean} {
    let lineNo = 1;
    let errors = false;
    let tokens: Token[] = [];
    let equalFlag = false;
    let comment = false;

    for(let i = 0; i < input.length; i++) {
        const c = input[i];
        if(comment) {
            if(c == '\n') {
                lineNo += 1;
                comment = false;
            }
            continue;
        }
        switch (c) {
            case '(':
                tokens.push(new Token(TokenType.LEFT_PAREN, "("));
                break;
            case ')':
                tokens.push(new Token(TokenType.RIGHT_PAREN, ")"));
                break;
            case '{':
                tokens.push(new Token(TokenType.LEFT_BRACE, "{"));
                break;
            case '}':
                tokens.push(new Token(TokenType.RIGHT_BRACE, "}"));
                break;
            case '*':
                tokens.push(new Token(TokenType.STAR, "*"));
                break;
            case ',':
                tokens.push(new Token(TokenType.COMMA, ","));
                break;
            case '.':
                tokens.push(new Token(TokenType.DOT, "."));
                break;
            case '-':
                tokens.push(new Token(TokenType.MINUS, '-'));
                break;
            case '+':
                tokens.push(new Token(TokenType.PLUS, '+'));
                break;
            case ';':
                tokens.push(new Token(TokenType.SEMICOLON, ';'));
                break;
            case '!':
                tokens.push(new Token(TokenType.BANG, '!'));
                break;
            case '<':
                tokens.push(new Token(TokenType.LESS, "<"));
                break;
            case '>':
                tokens.push(new Token(TokenType.GREATER, ">"));
                break;
            case '/': {
                const prev = tokens.pop();
                if(prev?.kind == TokenType.SLASH) {
                    // We need to read to the end of the line
                    comment = true;
                    continue;
                }
                if(prev){
                    tokens.push(prev);
                }
                tokens.push(new Token(TokenType.SLASH, "/"));
                break;
            }
            case '"':
                let {str, length} = readString(input.slice(i));
                if(length < 0) {
                    console.error(`[line ${lineNo}] Error: Unterminated string.`);
                    errors = true;
                    i += str.length;
                    break;
                }
                i += length;
                tokens.push(new Token(TokenType.STRING, str, str.slice(1,-1)));
                break;
            case '=': {
                const prev = tokens.pop();
                if(prev?.kind == TokenType.EQUAL) {
                    tokens.push(new Token(TokenType.EQUAL_EQUAL, "=="));
                }else if(prev?.kind == TokenType.BANG){
                    tokens.push(new Token(TokenType.BANG_EQUAL, "!="))
                }else if(prev?.kind == TokenType.LESS){
                    tokens.push(new Token(TokenType.LESS_EQUAL, "<="))
                } else if(prev?.kind == TokenType.GREATER){
                    tokens.push(new Token(TokenType.GREATER_EQUAL, ">="))
                }else {
                    if(prev) {
                        tokens.push(prev);
                    }
                    tokens.push(new Token(TokenType.EQUAL, "="));
                }
                break;
            }
            case '\n':
                lineNo += 1;
            case ' ':
            case "\t":
                tokens.push(new Token(TokenType.NULL, ""));
                break;
            default:
                if(/\d/.test(c)) {
                    let num = readNumber(input.slice(i));
                    tokens.push(new Token(TokenType.NUMBER, num, parseFloat(num)));
                    i += num.length-1;
                    break;
                }
                if(/[a-zA-Z_]/.test(c)) {
                    let id = readIdentifier(input.slice(i));
                    if(keywords.has(id)){
                        tokens.push(new Token(keywords.get(id)!, id));
                    } else {
                        tokens.push(new Token(TokenType.IDENTIFIER, id));
                    }
                    i += id.length -1;
                    break;
                }
                errors = true;
                console.error(`[line ${lineNo}] Error: Unexpected character: ${c}`);
                tokens.push(new Token(TokenType.NULL, ""));
                break;
        }
    }
    tokens.push(new Token(TokenType.EOF, ""));
    return {tokens, errors};
}

const keywords = new Map([["and",TokenType.AND], ["class",TokenType.CLASS], ["else",TokenType.ELSE], ["false",TokenType.FALSE], ["for",TokenType.FOR], ["fun",TokenType.FUN], ["if",TokenType.IF], ["nil",TokenType.NIL], ["or",TokenType.OR], ["print",TokenType.PRINT], ["return",TokenType.RETURN], ["super",TokenType.SUPER], ["this",TokenType.THIS], ["true",TokenType.TRUE], ["var",TokenType.VAR], ["while",TokenType.WHILE]]);

function readString(input: string): { length: number, str: string } {
    for(let i = 1; i < input.length; i++) {
        const c = input[i];
        if(c == "\"") {
            return {length: i, str: input.slice(0, i+1)};
        } else if(c == "\n") {
            break;
        }
    }
    return {length: -1, str: input};
}

function readNumber(input: string): string {
    let matches = /^(\d+\.?\d*)/.exec(input);
    return matches![1];
}

function readIdentifier(input:string): string {
    let matches = /^([a-zA-Z_][a-zA-Z_\d]*)/.exec(input);
    return matches![1];
}